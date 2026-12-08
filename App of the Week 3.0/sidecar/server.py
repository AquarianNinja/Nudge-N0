"""Local inference sidecar for the Cohere Transcribe 2 models, Windows edition.

Run with:  .venv\\Scripts\\python.exe server.py   then open http://127.0.0.1:8778/
Based on simonw/cohere-transcribe-ui (Apache 2.0), adapted for Windows.
"""

import asyncio
import collections
import contextlib
import re
import pathlib
import shutil
import subprocess
import threading
import time

import numpy as np
import torch
import uvicorn
from starlette.applications import Starlette
from starlette.requests import Request
from starlette.responses import FileResponse, JSONResponse, PlainTextResponse
from starlette.routing import Route, WebSocketRoute
from starlette.websockets import WebSocket, WebSocketDisconnect

MODELS = {
    "nano": {"id": "CohereLabs/cohere-transcribe-2.0-nano", "label": "Nano (450M)"},
    "full": {"id": "CohereLabs/cohere-transcribe-2.0", "label": "Full (2B)"},
}
DEFAULT_MODEL = "nano"
enabled_models = [DEFAULT_MODEL]
LANGUAGES = ["ar", "de", "el", "en", "es", "fr", "it", "ja", "ko", "nl", "pl", "pt", "vi", "zh"]
SAMPLE_RATE = 16_000
HERE = pathlib.Path(__file__).parent

state = {"device": None, "models": {}, "status": {key: "waiting" for key in MODELS}}
lock = threading.Lock()


class ModelNotReady(Exception):
    pass


# WINDOWS: CUDA first, then DirectML (torch-directml), then CPU. No MPS on Windows.
def pick_device():
    if torch.cuda.is_available():
        return "cuda"
    try:
        import torch_directml  # noqa
        return "directml"
    except Exception:
        return "cpu"


def _directml_device():
    import torch_directml
    return torch_directml.device()


def load_model(key):
    from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

    model_id = MODELS[key]["id"]
    state["status"][key] = "loading"
    print(f"Loading {model_id}...", flush=True)
    try:
        from huggingface_hub import snapshot_download
        path = snapshot_download(model_id)
        processor = AutoProcessor.from_pretrained(path)
        # Resolve the device the same way for every request in this process
        if state["device"] is None:
            state["device"] = pick_device()
        device = state["device"]
        # WINDOWS: torch-directml devices are objects, not strings, and
        # device_map does not accept them. Load on CPU then move.
        if device == "directml":
            dml = _directml_device()
            model = AutoModelForSpeechSeq2Seq.from_pretrained(path, dtype=torch.float32)
            model = model.to(dml)
        else:
            # bfloat16 weights are much slower than float32 on CPU
            dtype = torch.float32 if device == "cpu" else "auto"
            model = AutoModelForSpeechSeq2Seq.from_pretrained(path, device_map=device, dtype=dtype)
        state["models"][key] = (processor, model)
        # Warm up so the first real request isn't slow
        transcribe(np.zeros(SAMPLE_RATE, dtype=np.float32), "en", "verbatim", True, key)
    except Exception as e:
        state["models"].pop(key, None)
        state["status"][key] = f"error: {e}"
        print(f"Failed to load {model_id}: {e}", flush=True)
        return
    state["status"][key] = "ready"
    print(f"{model_id} ready on {state['device']}.", flush=True)


# WINDOWS: find ffmpeg, which winget installs outside PATH in some shells
def _ffmpeg():
    found = shutil.which("ffmpeg")
    if found:
        return found
    for candidate in (
        pathlib.Path.home() / r"AppData\Local\Microsoft\WinGet\Links\ffmpeg.exe",
        pathlib.Path(r"C:\Program Files\ffmpeg\bin\ffmpeg.exe"),
    ):
        if candidate.exists():
            return str(candidate)
    raise FileNotFoundError(
        "ffmpeg not found. Install it with:  winget install Gyan.FFmpeg")


def decode_audio(data: bytes) -> np.ndarray:
    """Decode any audio/video format ffmpeg understands to 16 kHz mono float32."""
    proc = subprocess.run(
        [_ffmpeg(), "-nostdin", "-loglevel", "error", "-i", "pipe:0",
         "-f", "f32le", "-ac", "1", "-ar", str(SAMPLE_RATE), "pipe:1"],
        input=data, capture_output=True,
    )
    if proc.returncode != 0:
        raise ValueError(proc.stderr.decode(errors="replace").strip() or "ffmpeg failed")
    return np.frombuffer(proc.stdout, dtype=np.float32).copy()


def transcribe(audio: np.ndarray, language, mode: str, timestamps: bool, model_key: str = DEFAULT_MODEL) -> dict:
    if model_key not in state["models"]:
        raise ModelNotReady(f"{MODELS[model_key]['label']} is not ready ({state['status'][model_key]})")
    processor, model = state["models"][model_key]
    with lock, torch.inference_mode():
        start = time.perf_counter()
        inputs = processor.apply_transcription_request(
            audio, language=language, transcript_mode=mode
        ).to(model.device, dtype=model.dtype)
        chunk_index = inputs["audio_chunk_index"]
        if timestamps:
            out = model.generate(**inputs, return_alignment_logits=True)
            text = processor.decode(out.sequences, skip_special_tokens=True, audio_chunk_index=chunk_index)[0]
            aligned = processor.align_word_timestamps(
                [text], out.alignment_logits, inputs["attention_mask"],
                language=language, audio_chunk_index=chunk_index,
            )[0]
            words = [
                {"text": w["text"], "start": w["timestamp"][0], "end": w["timestamp"][1]}
                for w in aligned["chunks"]
            ]
        else:
            out = model.generate(**inputs)
            text = processor.decode(out, skip_special_tokens=True, audio_chunk_index=chunk_index)[0]
            words = None
        elapsed = time.perf_counter() - start
    return {"text": text, "words": words, "elapsed": elapsed, "model": model_key}


async def homepage(request: Request):
    # The native app is the UI; serve the original index.html if it sits next to server.py
    page = HERE / "index.html"
    if page.exists():
        return FileResponse(page, headers={"Cache-Control": "no-cache"})
    return PlainTextResponse("This sidecar is driven by the TranscribeApp native client.\n"
                             f"Endpoints: /info, /transcribe (POST), /live (WebSocket), port {8778}.\n")


async def robots_txt(request: Request):
    return PlainTextResponse("User-agent: *\nDisallow: /\n")


async def info(request: Request):
    return JSONResponse({
        "device": state["device"],
        "languages": LANGUAGES,
        "models": [{"key": k, "id": m["id"], "label": m["label"], "status": state["status"][k]}
                   for k, m in MODELS.items() if k in enabled_models],
    })


async def transcribe_endpoint(request: Request):
    form = await request.form()
    upload = form.get("audio")
    if upload is None or isinstance(upload, str):
        return JSONResponse({"error": "No audio file provided"}, status_code=400)
    language = form.get("language") or None
    if language is not None and language not in LANGUAGES:
        return JSONResponse({"error": f"Unsupported language {language!r}"}, status_code=400)
    mode = form.get("mode", "verbatim")
    if mode not in ("verbatim", "clean"):
        return JSONResponse({"error": f"Unsupported mode {mode!r}"}, status_code=400)
    timestamps = form.get("timestamps") == "1"
    model_key = form.get("model") or DEFAULT_MODEL
    if model_key not in enabled_models:
        return JSONResponse({"error": f"Unknown model {model_key!r}"}, status_code=400)

    data = await upload.read()
    try:
        audio = await asyncio.to_thread(decode_audio, data)
    except ValueError as e:
        return JSONResponse({"error": f"Could not decode audio: {e}"}, status_code=400)
    if len(audio) < SAMPLE_RATE // 10:
        return JSONResponse({"error": "Audio is too short"}, status_code=400)

    try:
        result = await asyncio.to_thread(transcribe, audio, language, mode, timestamps, model_key)
    except ModelNotReady as e:
        return JSONResponse({"error": str(e)}, status_code=503)
    result["duration"] = len(audio) / SAMPLE_RATE
    return JSONResponse(result)


# ---------------------------------------------------------------------------
# Live transcription: identical VAD logic to the original, unchanged.
# ---------------------------------------------------------------------------

FRAME = 480
PREROLL_FRAMES = 17
END_SILENCE = 1.0
MIN_SPEECH = 0.25
PARTIAL_EVERY = 0.3
MAX_SEGMENT = 20.0
COMMIT_HOLDBACK = 2.0
CJK = re.compile(r"[぀-ヿ㐀-鿿]")


def join_words(words):
    out = ""
    for w in words:
        if out and not (CJK.search(w["text"][:1]) and CJK.search(out[-1:])):
            out += " "
        out += w["text"]
    return out


def decapitalize(text):
    first = text.split(" ", 1)[0]
    if len(first) > 1 and first[0].isupper() and first[1:2].islower() and not first.startswith("I'"):
        return text[0].lower() + text[1:]
    return text


class LiveSession:
    def __init__(self, language, mode, model_key):
        self.language, self.mode, self.model_key = language, mode, model_key
        self.pending, self.pending_lock = [], threading.Lock()
        self.carry = np.zeros(0, dtype=np.float32)
        self.total = 0
        self.preroll = collections.deque(maxlen=PREROLL_FRAMES)
        self.recent_rms = collections.deque(maxlen=100)
        self.seg = None
        self.seg_start = 0
        self.silence = 0
        self.speech = 0
        self.last_partial = 0
        self.continuing = False
        self.stopping = False
        self.finished = False

    def _fix(self, text):
        return decapitalize(text) if self.continuing else text

    def feed(self, samples):
        with self.pending_lock:
            self.pending.append(samples)

    def _is_speech(self, frame):
        rms = float(np.sqrt(np.mean(frame * frame)))
        self.recent_rms.append(rms)
        noise = float(np.percentile(self.recent_rms, 10))
        return rms > max(0.006, noise * 3)

    def _run(self, audio, timestamps):
        return transcribe(audio, self.language, self.mode, timestamps, self.model_key)

    def _commit(self, audio, start_sample):
        if self.speech * FRAME < MIN_SPEECH * SAMPLE_RATE:
            return []
        r = self._run(audio, True)
        offset = start_sample / SAMPLE_RATE
        words = [{"text": w["text"], "start": round(w["start"] + offset, 3), "end": round(w["end"] + offset, 3)}
                 for w in r["words"]]
        if not r["text"].strip():
            return []
        if words:
            words[0]["text"] = self._fix(words[0]["text"])
        return [{"type": "final", "text": self._fix(r["text"].strip()), "words": words, "elapsed": r["elapsed"]}]

    def _end_utterance(self):
        events = self._commit(np.concatenate(self.seg), self.seg_start)
        self.seg = None
        self.speech = self.silence = self.last_partial = 0
        self.continuing = False
        return events + [{"type": "partial", "text": ""}]

    def _force_commit(self):
        audio = np.concatenate(self.seg)
        r = self._run(audio, True)
        cutoff = len(audio) / SAMPLE_RATE - COMMIT_HOLDBACK
        keep = [w for w in r["words"] if w["end"] <= cutoff]
        events = []
        if keep:
            cut = int(keep[-1]["end"] * SAMPLE_RATE)
            offset = self.seg_start / SAMPLE_RATE
            words = [{"text": w["text"], "start": round(w["start"] + offset, 3), "end": round(w["end"] + offset, 3)}
                     for w in keep]
            words[0]["text"] = self._fix(words[0]["text"])
            text = join_words(words)
            events.append({"type": "final", "text": text, "words": words, "elapsed": r["elapsed"]})
            self.continuing = not re.search(r"[.!?。？！]$", text)
        else:
            cut = len(audio) - int(COMMIT_HOLDBACK * SAMPLE_RATE)
        rest = audio[cut:]
        self.seg = [rest[i:i + FRAME] for i in range(0, len(rest), FRAME)]
        self.seg_start += cut
        self.last_partial = 0
        return events

    def step(self):
        with self.pending_lock:
            chunks, self.pending = self.pending, []
        data = np.concatenate([self.carry, *chunks]) if chunks else self.carry
        n = len(data) // FRAME
        events = []
        for i in range(n):
            frame = data[i * FRAME:(i + 1) * FRAME]
            speech = self._is_speech(frame)
            frame_start = self.total
            self.total += FRAME
            if self.seg is None:
                if speech:
                    self.seg = list(self.preroll) + [frame]
                    self.seg_start = frame_start - FRAME * len(self.preroll)
                    self.preroll.clear()
                    self.speech, self.silence = 1, 0
                else:
                    self.preroll.append(frame)
                continue
            self.seg.append(frame)
            if speech:
                self.speech += 1
                self.silence = 0
            else:
                self.silence += 1
                if self.silence * FRAME >= END_SILENCE * SAMPLE_RATE:
                    events += self._end_utterance()
        self.carry = data[n * FRAME:]

        if self.stopping:
            if self.seg is not None:
                events += self._end_utterance()
            self.finished = True
            return events

        if self.seg is not None:
            seg_len = len(self.seg) * FRAME
            if seg_len >= MAX_SEGMENT * SAMPLE_RATE:
                events += self._force_commit()
            elif (seg_len - self.last_partial >= PARTIAL_EVERY * SAMPLE_RATE
                  and self.speech * FRAME >= MIN_SPEECH * SAMPLE_RATE):
                r = self._run(np.concatenate(self.seg), False)
                self.last_partial = seg_len
                events.append({"type": "partial", "text": self._fix(r["text"].strip()), "elapsed": r["elapsed"]})
        return events


async def live_endpoint(ws: WebSocket):
    await ws.accept()
    language = ws.query_params.get("language") or None
    mode = ws.query_params.get("mode", "verbatim")
    model_key = ws.query_params.get("model") or DEFAULT_MODEL
    if (language is not None and language not in LANGUAGES) or mode not in ("verbatim", "clean") \
            or model_key not in state["models"]:
        await ws.close(code=1008, reason="Bad language or mode, or model not ready")
        return
    session = LiveSession(language, mode, model_key)
    closed = asyncio.Event()

    async def receive():
        try:
            while True:
                msg = await ws.receive()
                if msg["type"] == "websocket.disconnect":
                    break
                if msg.get("bytes"):
                    session.feed(np.frombuffer(msg["bytes"], dtype=np.float32).copy())
                elif msg.get("text") == "stop":
                    session.stopping = True
                    return
        except WebSocketDisconnect:
            pass
        closed.set()

    receiver = asyncio.create_task(receive())
    try:
        while not closed.is_set():
            events = await asyncio.to_thread(session.step)
            for event in events:
                event["audio_time"] = session.total / SAMPLE_RATE
                await ws.send_json(event)
            if session.finished:
                await ws.send_json({"type": "done", "audio_time": session.total / SAMPLE_RATE})
                await ws.close()
                break
            if not events:
                await asyncio.sleep(0.05)
    except (WebSocketDisconnect, RuntimeError):
        pass
    finally:
        receiver.cancel()


@contextlib.asynccontextmanager
async def lifespan(app):
    await asyncio.to_thread(load_model, DEFAULT_MODEL)
    for key in enabled_models:
        if key != DEFAULT_MODEL:
            threading.Thread(target=load_model, args=(key,), daemon=True).start()
    yield


app = Starlette(
    routes=[
        Route("/", homepage),
        Route("/info", info),
        Route("/robots.txt", robots_txt),
        Route("/transcribe", transcribe_endpoint, methods=["POST"]),
        WebSocketRoute("/live", live_endpoint),
    ],
    lifespan=lifespan,
)

if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8778)  # WINDOWS: 8778, leaves 8777 for the Mac original
    parser.add_argument("--full", action="store_true",
                        help="Also load the full 2B model (4.3 GB download)")
    args = parser.parse_args()
    if args.full:
        enabled_models.append("full")
    uvicorn.run(app, host=args.host, port=args.port)
