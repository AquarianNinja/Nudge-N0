# Start here: build Changewise with Claude Code

This guide is for you, the person running the build. Claude Code doesn't need to read it.

## What you need

| Item | Why |
|---|---|
| Git | Clone the repository; every step ends in a commit |
| Node.js (current LTS release) | Build and test the extension |
| Google Chrome 138 or later | Load and test the extension; on-device AI needs Chrome 138+ |
| Claude Code, signed in | Runs the build prompts |
| Optional: a read-only GitHub fine-grained personal access token | Private repositories and more API calls (60 per hour without a token, 5,000 with one) |
| Optional: an API key from Anthropic, OpenAI, Google Gemini or OpenRouter | Only to test the "bring your own key" AI option |

Chrome's on-device AI needs Windows 10/11, macOS 13+, Linux or a Chromebook Plus, at least 22 GB of free disk space, and either a GPU with more than 4 GB of video memory or 16 GB of RAM with 4 CPU cores. Without it the extension still works; the AI features say why they're unavailable.

## One-time setup
1. Clone the repository.
2. Open a terminal in the kit folder. If it's the `App of the Week 2.0` folder, quote the name because it contains spaces: `cd "App of the Week 2.0"`. You can also rename your local copy; Git doesn't mind.
3. Run `claude`.

## Run one step
1. Type `/clear` to start a fresh session.
2. Pick the model with `/model`: **Opus** for P01, P11, P12 and P17, **Sonnet** for every other step. Opus uses noticeably more of your plan's usage.
3. Send one line, for example `Run prompts/P00.md`. Type the bare path, without `@` in front: the `@` form pulls in extra context.
4. Wait for the short summary (5 lines at most), then go to the next step.

The full step list, with links, is in the [README](README.md#build-steps).

## The two gates
Claude Code stops twice and waits for you.

**Gate A, after P01.** Open [docs/decisions.md](docs/decisions.md), [docs/api.md](docs/api.md) and [docs/permissions.md](docs/permissions.md). Read the "Questions for Gate A" and anything marked BLOCKED. Reply `approved`, or say what to change.

**Gate B, after P07.**
1. Run `npm run build`.
2. Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and select the `dist` folder.
3. Work through items 1 to 6 of [docs/manual-test.md](docs/manual-test.md).
4. For each problem: `/clear`, then send `Run prompts/FIX.md` followed by one sentence describing it.

## Usage limits
- Check `/usage` before the bigger steps: P07, P09, P12, P13 and P17.
- To stop safely before a limit: `Run prompts/CHECKPOINT.md`
- After a limit resets, start a fresh session (not the old one) and send `Run prompts/RESUME.md`. It continues from the last commit and [docs/progress.md](docs/progress.md).
- If a step is too big, split it: `Run prompts/P13.md, tasks 1 to 2 only.` Run the rest in the next session.

## After the build
- P19 writes the store documents into `docs/store/`: privacy policy, Limited Use statement, listing text and an IT-admin page.
- P20 runs every automated check and lists the manual tests left for you (items 7 to 16 of [docs/manual-test.md](docs/manual-test.md)).
- To publish, register as a Chrome Web Store developer, upload the ZIP that `npm run zip` creates, and paste in the listing and privacy texts from `docs/store/`.

## Keep the clean-room promise
- Don't add other extensions' source code to this repository.
- Don't give Claude Code any report that describes another extension's internals. Everything it needs is in [docs/spec/](docs/spec/).

## Troubleshooting

| Problem | What to do |
|---|---|
| A rate-limit notice on every pull request | Add a read-only fine-grained token in the extension's options |
| "On-device AI unavailable" | Check the hardware list above, or connect your own provider key in options |
| Scripts fail because the path has spaces | Rename your local folder (for example `app-of-the-week-2`) |
| Claude Code reads files the step didn't list | Remind it: "Follow the session protocol in CLAUDE.md" |
