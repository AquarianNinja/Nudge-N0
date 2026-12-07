/**
 * Service-worker entry point. Answers PING so the E2E harness can prove the
 * worker is alive. All GitHub API calls and credential handling live here.
 */
interface PingRequest {
  type: "PING";
}

type RuntimeRequest = PingRequest;

chrome.runtime.onMessage.addListener((request: unknown, sender, sendResponse) => {
  const req = request as RuntimeRequest | undefined;
  if (req?.type === "PING") {
    sendResponse({ ok: true, from: "service-worker" });
    return;
  }
  if (sender.id !== chrome.runtime.id) {
    sendResponse({ ok: false, error: "unknown-sender" });
    return;
  }
  sendResponse({ ok: false, error: "unknown-type" });
});
