[Paste the Standard Preamble here, then the text below.]

PHASE 6: MEDIA PIPELINE AND TRANSCRIPTION. Tasks T-6.1 to T-6.5. Services:
CS-06, CS-07. Depends on: Phase 5 (T-5.2), the Phase 0 model spike (T-0.3),
and T-2.3 metering. Requirements: APP01-F014, APP01-F015, APP02-F033,
APP07-F051, APP09-F001, APP01-F001, APP01-F002, APP01-F006, APP01-F010,
APP01-F012, APP01-F020, APP01-F021.

YOUR TASKS:
1. T-6.1 Import, large media, batch, Migration Studio (CS-06, APP01-F014,
   F015, APP02-F033, APP07-F051). One recording in, one meeting out.
   Configurable targets: 5 GB per file, 20 GB Advanced mode, 50 GB per batch;
   no arbitrary duration limit. Formats: MP3, M4A, WAV, FLAC, AAC, OGG, OPUS,
   AMR, 3GP/3GPP; MP4, MOV, MKV, WEBM, AVI, WMV, MPEG/MPG, M4V. Smart Import
   Preview; on-device audio extraction and conversion; automatic sections at
   natural pauses never shown as separate meetings; phased transcription with
   consolidated transcript, global timestamps, speaker continuity, gaps
   labelled; partial results only with approval. Batch transcription.
   Migration Studio: Otter and Granola exports first, preview, bulk progress,
   resumable, duplicate-safe, source labels.
2. T-6.2 Audio Enhancement Part A (APP09-F001). Audio Health Assessment;
   evaluate candidates (DeepFilterNet3, RNNoise, Krisp RTC, NVIDIA Maxine,
   ClearerVoice/MossFormer, WebRTC APM) per licensing; may skip enhancement.
   Noise reduction, echo treatment, conservative loudness levelling; never
   treats participants as noise. Modes: Automatic (default), Gentle,
   Balanced, Strong, Meeting Conversation, Focused Listening. Smart
   transcription-source choice (cleaner is not always better). Original
   always kept except authorised redaction; enhanced versions labelled;
   Before/After comparison; Audio Quality Report; Audio Enhancement Studio.
   Live virtual microphone is Part B, Could Have: hook only.
3. T-6.3 Transcription orchestrator (APP01-F001, F002, F006, F010, F012).
   Model catalogue with accuracy and speed ratings. Per-meeting on-device or
   cloud choice (C-07). Live transcription with speaker identification, kept
   as its own version; recorded audio re-transcribable with one or more cloud
   models, each a version. English-only options with the language stored per
   meeting (C-09). Bundled model preloaded for a fast start (per T-0.3
   results).
4. T-6.4 Transcript versions and multichannel merge (APP01-F020). Each
   channel transcribed independently preserving timestamps and channel IDs;
   merged into one chronological transcript; speaker identification within a
   channel holding several voices.
5. T-6.5 Transcript editor with tracked edits (APP01-F021). Edits create
   tracked versions; originals preserved. Low-confidence review
   (APP01-F021.1) is Should Have: hook only.

DO NOT BUILD: downloadable extra on-device models (APP01-F003: exactly one
bundled model), human-verified transcripts (APP15-F001), spoken punctuation
(APP01-F037), any non-English transcription behavior beyond storing the
language field.

SWARM: per the Standard Preamble. SA-5 verifies every transcription run goes
through metering and creates versioned artifacts with lineage; SA-4 tests
import interruptions, partial results, and merge edge cases (overlapping
channels, empty channels).
