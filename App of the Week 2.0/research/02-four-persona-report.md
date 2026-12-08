# One GitHub Companion, Four Personas: Updated Research (Dec 2026)

> **Research round 2 of 2 (current).** This report updates [round 1](01-market-gap-report.md) with two new personas and an AI design. The Claude Code build kit that came out of it is the rest of this repository: [CLAUDE.md](../CLAUDE.md), [docs/](../docs/) and [prompts/](../prompts/).

Build one privacy-first Chrome extension that helps people understand and act on GitHub pull requests and issues. The re-review/interdiff core from the previous report stays. On top of it, add a "Request Decoder", a review-comment checklist and a plain-language status view, so a junior engineer can answer "what exactly is my manager asking me to change, and am I done?" and a non-technical stakeholder can answer "what does this do, and is it blocked?". Run the deterministic logic locally and on-device AI by default. Use the user's own API key only after explicit consent.

**TL;DR**
- **The need is real and well evidenced.** Confusion in code review is a documented, multi-cause problem: Ebert et al. (EMSE 2021) found 30 reasons, 14 impacts and 13 coping strategies. Newcomers' top barriers are missing technical experience, social interaction and "finding a way to start" (Steinmacher et al.). In 2026, AI makes this worse for juniors: in Anthropic's randomized trial (Shen & Tamkin, arXiv 2601.20245, Jan 2026), AI-assisted learners scored 17% lower on comprehension (50% vs 67%) with no significant speed gain. So the extension should explain and coach, not just write code.
- **The 2026 tool landscape points to a browser extension.** CodeRabbit-style AI reviewers are GitHub Apps that org owners can restrict. GitHub Models was retired on July 30, 2026. The Copilot SDK runs through the Copilot CLI and cannot be called from an extension. Chrome's Prompt API has been stable for extensions since Chrome 138, and Chrome says "No data is sent to Google or any third party." Use deterministic logic first, Chrome built-in AI second, and the user's own key (Anthropic/OpenAI/Gemini/OpenRouter) only after opt-in.
- **Ship one extension with switchable modules under one narrow focus area ("understanding and acting on GitHub pull requests and issues").** That framing is allowed by Chrome Web Store's single-purpose FAQ. Conflicts between separately installed GitHub extensions are documented (Octotree vs Refined GitHub, fixed in Octotree 7.6.1; Material Icons "Conflict with Refined GitHub (#148)"). v1 has six modules: checkpoints/interdiff, triage card, Request Decoder, review checklist, jargon glossary, status view. Leave repo trees, icons and CI auto-fix to others or to GitHub.

## Assumptions
- **Product:** one public Chrome Web Store extension (Manifest V3) with switchable modules.
- **AI and data:** no developer backend at launch. AI runs on-device by default, or with the user's own key after explicit opt-in. Repository content never leaves the browser without consent.
- **Clean room:** no competitor source code is analyzed, quoted or reproduced. Only product-level information is used (listings, docs, changelogs, public issues).
- **Evidence labels:** "Verified" = read in a primary source. "Secondary" = reported by a third party and not checked against the primary source. "Inference" = my reasoning.

## 1. Executive summary: updated product direction
The previous report's conclusion still holds: re-review after force-push and structural triage of large or agent-authored PRs are the clearest unmet needs for reviewers. This update adds two personas who have the same root problem from the other side. They cannot quickly tell what is being asked, what changed, and what "done" means.
- **Junior engineers** get vague issues, terse review comments full of jargon (nit, PTAL, LGTM), "Changes requested" states and rebase/CI mechanics.
- **Non-technical stakeholders** see raw diffs and review states with no business-level status.

The product becomes a PR and issue companion with three layers:
1. **Deterministic layer (always on, no AI).** Checkpoints, interdiff, triage, thread and check status, glossary.
2. **Explanation layer (AI, on-device by default).** Task cards, persona-adaptive explanations and a status summary. Every claim must cite a comment, file or line the extension actually fetched.
3. **Action helpers (human-approved).** Copy-ready prompts for the user's own coding agent, plus draft replies that are never posted without a click.

The learning-first design is an evidence-based choice, not a nice-to-have. The Shen & Tamkin RCT found that "conceptual inquiry" interaction patterns kept comprehension (≥65%), while full delegation dropped it below 40%.

## 2. Personas and top pain points
**A. Reviewer/maintainer (from the previous report; evidence unchanged)**
- Re-review breaks after force-push.
- Large and agent-authored PRs; Octoverse 2026 says "more than 40% of pull requests are agent-generated".
- 11.8% more review rounds on AI-generated code (arXiv 2610.11179).
- Low-quality "AI slop" (Linux Foundation survey, Oct 2026).

**B. Junior / early-career engineer**
1. **Not understanding the request (strong; ≥4 independent sources).**
   - Ebert et al.'s confusion framework lists "lack of understanding of the intention of peers' comments" and language issues among the causes. Confusion delays merges, lowers review quality and causes "blind approval".
   - A 2025 study of 182 open-source GitHub projects (Rahman, Codabux & Roy, "Investigating the Understandability of Review Comments on Code Change Requests", MSR 2025) found that 24% of code-change-request comments, out of 466K, "led to author confusion" (Verified via the MSR 2025 program abstract, also on IEEE Xplore).
   - Practitioner glossaries (Google's engineering practices for LGTM/Nit/Optional/FYI, the Go wiki for PTAL, Conventional Comments) exist because the shorthand is opaque. A first-person account ("I Thought 'LGTM' Was a Typo for Two Months", DevGlish blog) describes treating every comment as equally urgent. That account is anecdotal.
2. **Not knowing where or how to start (strong, older evidence).**
   - Steinmacher et al.'s systematic review (21 studies) ranks previous technical experience, receiving responses, social interaction and "finding a way to start" as the most evidenced newcomer barriers.
   - Social-interaction barriers appeared in 71% of the studies. This fits the fear-of-asking theme.
3. **Mechanics: rebase, force-push, CI, thread resolution (moderate).** This is inferred from the reviewer-side evidence (force-push breaks review context) plus glossary demand. I found no 2025–2026 survey that quantifies it for juniors (Gap).
4. **AI-era dynamics (strong).**
   - Stack Overflow 2025 Developer Survey (Stack Overflow blog): 84% use or plan to use AI tools, 46% distrust AI accuracy, and trust in AI accuracy "has fallen from 40% in previous years to just 29% this year". "An overwhelming 75% said they would still ask another person for help when they don't trust AI's answers", and 44% "learned with the help of AI-enabled tools, up from 37% in 2024".
   - Shen & Tamkin: a 17% comprehension drop, with debugging hit hardest.
   - Fewer junior seats:
     - SignalFire "State of Tech Talent Report – 2026" (Jun 22, 2026; Verified): new-grad/entry-level hiring is "down roughly 65% at the Tech Majors and down ~76% at early stage startups compared to 2019".
     - Stanford Digital Economy Lab (Brynjolfsson, Chandar & Chen, "Canaries in the Coal Mine?", Aug 12, 2026 revision, ADP payroll data; Verified): employment of ages 22–25 in highly AI-exposed occupations "now stands about 19% below where it would be", up from a 15% shortfall at the July 2025 data vintage.
     - IZA paper: a 14–15% relative decline in junior vs senior postings (Secondary).
   - Implication (Inference): fewer juniors, with less mentoring time each, which raises the value of self-serve explanation.

**C. Non-technical stakeholder (PM, BA, QA, designer, client, executive)**
- **What the evidence says (weak to moderate, mostly vendor-authored).** Vendor posts say PMs "wait until staging or production to validate" and that raw Markdown diffs drive reviewers away (Vidyard/GoVideoLink, DraftView, Code2Docs). GitHub's own blog ("Not just for developers") pitches Copilot Chat to "translate code into clear, simple language" for non-technical staff. A Berkeley iSchool 2025 capstone (PushToProd) targets PM–engineering misalignment.
- **Top needs (Inference):** "is it done / what blocks it / when does it ship", what the change means for users, and checking it against the original requirement.
- **Gap:** I found no peer-reviewed study of non-technical GitHub users. Treat this persona as a hypothesis to validate with launch interviews.

## 3. Coverage matrix (Dec 2026)
| Pain point | Native GitHub | AI review Apps (CodeRabbit, Qodo, Graphite, Greptile) | Existing extensions | Gap for us |
|---|---|---|---|---|
| Re-review after force-push | Commit links only (PR Overview preview, Nov 19) | Partial (incremental reviews) | None maintained | **High** |
| Structural triage | Size stats only | Summaries, risk comments | None | **High** |
| Decode manager's request into a task | Copilot Chat (ask manually); Copilot agent can *do* the task | CodeRabbit Issue Planner (Feb 2026, Secondary) needs App install | None | **High** |
| Review comments → checklist with severity | Resolve/unresolve; "Changes requested" | Severity labels on *their own* comments | Refined GitHub UI tweaks | **High** |
| Jargon/mechanics help | Docs, GitHub Skills | No | None | Medium (cheap) |
| Non-technical status | Checks/review badges, Projects | Walkthroughs aimed at engineers | None | **Medium–High** |
| CI failure explanation | Copilot "Explain error" (GA Jan 2025) | Some | None | Low: leave native |
| Repo tree / icons | Native tree, "t" finder | — | Octotree, Gitako, Material Icons | Low: drop |

**Installation barrier, hypothesis checked:**
- **GitHub Apps (Verified, GitHub Docs).** Org owners "can restrict GitHub App installations to only organization owners". Members can only *request* installation. OAuth apps "require organization approval by default".
- **Browser extensions (Verified, Chrome Enterprise Help).** Managed Chrome can be set to "Block all apps, admin manages allowlist, users may request extensions".
- **Tokens (Verified).** GitHub org owners can block or require approval for fine-grained PATs.
- **Conclusion.** An extension skips GitHub-org approval but not browser management or PAT policy. The extension must work without a token on public repos and degrade gracefully when blocked. Ship an IT-admin one-pager.

## 4. Innovative AI and agentic solutions, evaluated
| Idea | Evidence of need | Data read | AI runs | Hallucination risk and mitigation | Verdict |
|---|---|---|---|---|---|
| **Request Decoder → Task card** (ask, why, acceptance criteria, candidate files, steps, glossary, questions to ask) | Strong | Issue/PR body, comments, linked PRs, CONTRIBUTING, CODEOWNERS, tree paths | On-device; BYO key for long context | High for "files to change". Label files as *candidates* with the reason (path match, CODEOWNERS, linked-PR history); every bullet cites a source ID; "Questions to ask" is always shown | **v1** |
| **Persona modes** (Junior / Non-technical / Expert) | Strong / moderate | Same | Same | Medium. Same citation contract; Expert mode is shortest | **v1** (inside the Decoder) |
| **Review checklist** (blocking / nit / question / suggestion; unresolved → checklist; pre-flight "ready to re-request?") | Strong | Reviews, review comments, thread state | Rules first (nit:, Conventional Comments labels, review state); AI only for unlabeled comments | Low–medium. Show "classified by rule" vs "AI guess" | **v1** |
| **Learning-first hints** (hint → explanation → answer) | Strong (Shen & Tamkin) | — | Prompt style | Low | **v1** (default for Junior mode) |
| **Jargon glossary/hovercards** | Strong | Static JSON | None | None | **v1** (panel-only; DOM hovercards later) |
| **Status translator** | Moderate | Checks, reviews, mergeability, linked issues, milestones | Deterministic status + optional AI "what it does for users" | Status is computed, never generated | **v1** |
| **Task-prompt builder** (copy a verified prompt for Claude Code / Copilot agent / Codex) | Moderate (Inference) | Task card | Template | Low; uses only cited facts | **v1.1** |
| **Draft replies / PR description** | Moderate | Thread + diff | AI | Medium; posting requires preview + click + `pull_requests:write` opt-in | **v1.1** |
| **Agentic context gatherer** (read-only tool loop) | Moderate | Allowlisted GET endpoints, same repo only | BYO key (Prompt API tool use reportedly behind a flag, Secondary) | Prompt injection (see §5); step and token budget | **v1.2** |
| **CI failure explainer** | Low (native) | Logs | — | — | Leave to Copilot |

## 5. Recommended AI architecture
**AI runtime options in late 2026**
- **Tier 0: deterministic (always).** Diffing, checkpoints, triage, status and glossary. No AI.
- **Tier 1: Chrome built-in AI (default for AI features).**
  - The Prompt API has been stable in extensions since Chrome 138 and on the web since Chrome 148. Multimodal input and structured output are supported (Chrome docs, updated Oct 21, 2026).
  - Hardware: Windows 10/11, macOS 13+, Linux or Chromebook Plus; 22 GB free; GPU >4 GB VRAM or 16 GB RAM with 4 cores; no mobile. "No data is sent to Google or any third party."
  - The context window is small. Secondary sources cite about 4K–6K tokens, so read `contextWindow` / `measureContextUsage()` at runtime and chunk.
  - Summarizer, Writer, Rewriter, Proofreader, Translator and Language Detector are also documented. Translator matters for non-English stakeholders.
- **Tier 2: bring your own key (opt-in per provider).**
  - Anthropic accepts browser calls only with `anthropic-dangerous-direct-browser-access: true`. Zero-data-retention orgs get a 401 "CORS requests are not allowed for this Organization" (Claude Platform docs).
  - OpenAI, Gemini and OpenRouter calls go from the service worker, using `optional_host_permissions` requested at opt-in (Inference; verify in the api.md ledger).
  - Keys are stored like the GitHub token and never sent to content scripts.
- **Tier 3: local Ollama (later).** localhost endpoint; needs CORS/origin configuration (unverified).
- **Dropped options:**
  - *GitHub Models.* Closed to new customers on Jun 16, 2026 and fully retired on Jul 30, 2026: "The playground, model catalog, inference API, and bring your own key (BYOK) are no longer available to any customer".
  - *Copilot entitlement.* The Copilot SDK (public preview Apr 2, 2026; reportedly GA at Build 2026, Secondary) talks to the Copilot CLI in server mode, and each prompt counts toward premium requests. An extension has no documented browser-side path to it, so v1 hands off to Copilot instead of calling it.
  - *WebLLM/transformers.js.* Allowed in principle: Chrome says "models are not considered remote hosted code", but the runtime .wasm must be bundled. Costs: 0.7–5 GB downloads and a much larger package. Defer.

**Data-flow disclosure and privacy rules**
- A per-feature badge shows "Local", "On-device AI" or "Sent to <provider>".
- The first send to a provider shows a modal listing exactly what will be sent.
- Private repos need a separate opt-in per provider.
- No telemetry.

**Prompt-injection defenses** (the Invariant Labs GitHub MCP exploit of May 26, 2025 showed one malicious public issue making an agent leak private-repo data into a public PR):
1. All repository text is untrusted data. It goes inside delimited, labeled blocks and never into the system prompt.
2. Tools are read-only GET endpoints, allowlisted and pinned to the **current owner/repo**. Cross-repo calls are rejected in code.
3. No automatic actions. Writes (comments) only after a preview and an explicit click, with a separate optional permission.
4. Output is parsed against a JSON schema. Uncited claims are dropped. Citations are checked against fetched IDs.
5. Rendering is text-only. Links, images and HTML from model output are stripped, which blocks exfiltration through image URLs.
6. Model output is never executed or eval'd.
7. A heuristic flag (e.g., "ignore previous instructions") shows a visible warning banner.
8. Per-run budgets for tokens, tool steps and cost, plus a kill switch.

## 6. Opportunity scoring (1–5; higher is better; risk inverted)
| Module | Need | Native gap | Feasibility | Risk (5 = low) | Fit with privacy | Total |
|---|---|---|---|---|---|---|
| Checkpoints + interdiff | 5 | 5 | 4 | 4 | 5 | **23** |
| Review checklist + pre-flight | 5 | 4 | 4 | 4 | 5 | **22** |
| Request Decoder (task card) | 5 | 4 | 3 | 3 | 4 | **19** |
| Structural triage card | 4 | 4 | 5 | 5 | 5 | **23** |
| Status translator | 3 | 4 | 4 | 4 | 4 | **19** |
| Jargon glossary | 4 | 3 | 5 | 5 | 5 | **22** |
| Task-prompt builder | 3 | 4 | 5 | 4 | 4 | 20 |
| Agentic gatherer | 3 | 3 | 2 | 2 | 3 | 13 |
| Repo tree / icons | 2 | 1 | 4 | 2 | 5 | 14 |

## 7. Positioning, name, single purpose, modules, roadmap
- **Positioning.** "Understand any pull request or issue: what changed since you last looked, what you're being asked to do, and what's left. Private by default."
- **Name ideas** (avoid "GitHub" as the leading word; trademark checks not done):
  - **Changewise** (preferred)
  - Interdiff
  - PR Compass
  - Diffwise
  - "… for GitHub" as a descriptor is acceptable only if brand guidance allows. Verify.
- **Single-purpose statement** (matches the CWS FAQ: "a single purpose limited to a narrow focus area or subject matter … can offer various functions related to that focus area"): *"Changewise helps you understand and act on GitHub pull requests and issues: what changed, what is being asked, and what remains to be done."* Every module must serve this sentence. Excess permissions "will be viewed as enabling unrelated functionalities".
- **v1 modules (each can be switched off):**
  1. Checkpoints & interdiff
  2. Changed-files panel with badges
  3. Triage card
  4. Request Decoder with persona modes
  5. Review checklist & pre-flight
  6. Status view and glossary
- **Keep / change / drop:**
  - **Keep:** PR changed-files tree (badge-centric), copy path/permalink, optional fine-grained PAT, no backend.
  - **Change:** UI moves to the side panel; search is PR-scoped.
  - **Drop:** repo-wide tree, file icons, recent files, raw/blame/history links, CI auto-fix.
- **Roadmap:**
  - **v1:** above.
  - **v1.1:** task-prompt builder; draft replies with approve-to-post; Translator.
  - **v1.2:** agentic gatherer (BYO key); DOM hovercards.
  - **Later:** Ollama, WebLLM, Firefox.

## 8. Feasibility, APIs, permissions, CWS policy
- **REST endpoints:** PR, PR files, reviews, review comments, issue comments, issue timeline (force-push events), compare, git trees/blobs, check runs, contents (CONTRIBUTING.md, CODEOWNERS).
- **GraphQL:** thread resolution state is likely GraphQL-only (`reviewThreads.isResolved`). Verify before use.
- **Rate limits:** 60/hr unauthenticated, 5,000/hr with a token, plus secondary limits. Use ETag caching and request coalescing.
- **Permissions:**
  - **Install-time:** `storage`, `sidePanel`, host `https://github.com/*`, `https://api.github.com/*`.
  - **Optional:** each AI provider host.
  - **Not requested:** `<all_urls>`, `tabs`, `scripting` on all sites.
- **CWS policy (Program Policies; Verified via sub-research):**
  - Single purpose "narrow and easy to understand". Remote-hosted logic is banned: external resources "must not contain any logic", and eval of fetched strings is forbidden.
  - Limited Use: data only "for the extension's disclosed single purpose". Transfers only "if necessary to providing or improving your single purpose". A Limited Use statement is required on the website. Prominent disclosure and consent come before collection.
  - Request "the narrowest permissions necessary".
  - "Developers must not obfuscate code".
- **Conflicts and churn:**
  - Octotree #1139 (Aug 2022): disabling Refined GitHub fixed the lag; fixed in Octotree 7.6.1.
  - Refined GitHub #2045 (2019): double file icons with another icon extension.
  - Material Icons for GitHub v1.16.0: "Conflict with Refined GitHub (#148)" (year likely 2026, unverified).
  - Refined GitHub 26.5.20: "Fix GitHub File Icons conflict (#9483)".
  - github-hovercard #140: severe slowdown only when combined with Refined GitHub.
  - Design rule: side panel first, minimal DOM injection, and one DOM-adapter module.

## 9. Public-launch considerations
- **Free and open source; no account.** The listing leads with "No data leaves your browser unless you connect an AI provider."
- **Launch assets:**
  - A privacy policy with a per-provider data table
  - The Limited Use statement
  - An enterprise/IT page: ID, permissions, data flows, allowlist instructions
- **Accessibility:** keyboard navigation, ARIA live regions for streaming text, respect for reduced motion.
- **Persona onboarding:** first run asks "I'm reviewing / I'm making a change / I'm tracking progress" and sets the default mode.
- **Validation:** 10–15 interviews each with juniors and PMs before investing in v1.1.

## 10. Open questions, unverified items, risks
- **Unverified:**
  - The IZA hiring number (secondary)
  - Copilot SDK GA status
  - Prompt API context size and tool-use status
  - The Material Icons conflict year
  - Ollama CORS setup
  - Whether thread resolution is GraphQL-only
  - The previous report's unverified "64% of maintainers" claim
- **Risks:**
  - On-device model quality on long PRs; mitigate with chunking and the BYO-key fallback.
  - GitHub UI churn (Refined GitHub #10381).
  - Native GitHub/Copilot absorbing the features.
  - Hallucinated "files to change"; mitigate with candidate labels and citations.
  - Single-purpose rejection if the modules drift.
  - Enterprise blocks.
- **Open questions:**
  - Will PMs install an extension at all?
  - Is plain-language status better delivered as a shareable link (needs a backend, which conflicts with the no-backend assumption)?

## Sources

Sources named in the text without a link below (for example Shen & Tamkin, arXiv 2601.20245; the Stack Overflow 2025 Developer Survey; SignalFire's State of Tech Talent Report 2026; Stanford Digital Economy Lab's "Canaries in the Coal Mine?"; Rahman, Codabux & Roy, MSR 2025) can be found by their titles.

### Junior engineers and review confusion
- [Ebert et al.: Confusion in Code Reviews (SANER 2019, PDF)](https://aserebre.win.tue.nl/SANER2019Felipe.pdf)
- [An exploratory study on confusion in code reviews (ResearchGate)](https://www.researchgate.net/publication/348834000_An_exploratory_study_on_confusion_in_code_reviews)
- [Steinmacher et al.: Barriers faced by newcomers to open source projects (Springer)](https://link.springer.com/chapter/10.1007/978-3-642-55128-4_21) · [PDF, USP](https://www.ime.usp.br/~gerosa/papers/Steinmacher2014_Chapter_BarriersFacedByNewcomersToOpen.pdf) · [PDF, Semantic Scholar](https://pdfs.semanticscholar.org/a3e1/408bde77c908046e8603a1287d588733c8c1.pdf)
- [InfoQ, Feb 2026: AI coding and skill formation](https://infoq.com/news/2026/02/ai-coding-skill-formation/)
- [TianPan: The skill atrophy trap](https://tianpan.co/blog/2026-04-19-skill-atrophy-ai-augmented-engineering)
- Review jargon glossaries: [cubic](https://www.cubic.dev/blog/code-review-glossary) · [heydeer](https://heydeer.ai/blog/code-review-comments) · [repowise](https://repowise.dev/blog/guides/nit-meaning-code-review)
- [DevGlish: I thought "LGTM" was a typo for two months](https://devglish.com/blog/thought-lgtm-was-typo)

### Non-technical stakeholders
- [DraftView: Why non-technical reviewers avoid GitHub](https://www.draftview.app/blog/why-non-technical-reviewers-wont-use-github)
- [GoVideoLink: How product managers can review pull requests without reading code](https://www.govideolink.com/blog/how-product-managers-review-pull-requests)
- [Code2Docs: Making engineering work visible to non-technical teams](https://code2docs.com/blog/making-engineering-work-visible-github-non-technical-teams)
- [GitHub Blog: Not just for developers](https://github.blog/ai-and-ml/github-copilot/not-just-for-developers-how-product-and-security-teams-can-use-github-copilot/)
- [Berkeley iSchool: PushToProd (2025 capstone)](https://www.ischool.berkeley.edu/projects/2025/pushtoprodai)

### AI review tools
- [CodeRabbit: Meet the Overview page for pull requests](https://www.coderabbit.ai/blog/introducing-overview)
- [CodeRabbit: How CodeRabbit Review works](https://www.coderabbit.ai/blog/coderabbit-review-reads-a-pr-how-author-would-explain-it)
- Reviews: [Knowara](https://knowara.com/ai-tools/coding/coderabbit-review/) · [Max Productive](https://max-productive.ai/ai-tools/coderabbit/)

### Installation and enterprise policy
- [GitHub Docs: Limiting OAuth app and GitHub App access requests and installations](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/limiting-oauth-app-and-github-app-access-requests-and-installations)
- [GitHub Docs (GHES 3.21): About programmatic access in your organization](https://docs.github.com/en/enterprise-server@3.21/organizations/managing-programmatic-access-to-your-organization/about-programmatic-access-in-your-organization)
- [Chrome Enterprise Help: Let users request extensions](https://support.google.com/chrome/a/answer/10405494)
- [Chrome Enterprise Help: Allow or block apps and extensions](https://support.google.com/chrome/a/answer/6177431?hl=en)

### AI runtimes
- [Chrome for Developers: The Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
- [Chrome for Developers: Extensions and AI](https://developer.chrome.com/docs/extensions/ai)
- [Prompt API proposal (webmachinelearning)](https://github.com/webmachinelearning/prompt-api)
- Guides: [Diego Rodriguez](https://www.diego-rodriguez.work/blog/chrome-built-in-ai-2026-gemini-nano-guide) · [SitePoint](https://www.sitepoint.com/chrome-window-ai-prompt-api-tutorial/) · [Apidog](https://apidog.com/blog/what-is-chrome-prompt-api/)
- [Claude Platform docs: Authentication](https://platform.claude.com/docs/en/manage-claude/authentication)
- [GitHub Changelog, Jun 16, 2026: GitHub Models no longer available to new customers](https://github.blog/changelog/2026-06-16-github-models-is-no-longer-available-to-new-customers/)
- [GitHub Changelog, Jul 30, 2026: GitHub Models is now retired](https://blog.github.com/changelog/2026-07-30-github-models-is-now-retired/)
- [GitHub Changelog, Apr 2, 2026: Copilot SDK in public preview](https://github.blog/changelog/2026-04-02-copilot-sdk-in-public-preview/)
- Secondary coverage: [Zenn: Microsoft Build 2026 summary](https://zenn.dev/headwaters/articles/microsoft-build-2026-github?locale=en) · [FAUN](https://faun.dev/news/github-launches-copilot-sdk-to-embed-agentic-ai-into-any-application/)
- [Example of a local-model plus bring-your-own-key AI layer (ayu-works/specimen PR #4)](https://github.com/ayu-works/specimen/pull/4)

### Prompt injection
- [Clampd: The GitHub MCP toxic flow](https://clampd.dev/blog/github-mcp-toxic-flow)
- [Safeguard: GitHub MCP private-repo prompt injection (2025)](https://safeguard.sh/resources/blog/github-mcp-private-repo-prompt-injection-2025)

### Chrome Web Store policy
- [Program Policies](https://developer.chrome.com/docs/webstore/program-policies/policies)
- [Extensions quality guidelines FAQ](https://developer.chrome.com/docs/webstore/program-policies/quality-guidelines-faq)
- [Troubleshooting Chrome Web Store violations (mirror)](https://chrome.jscn.org/docs/webstore/troubleshooting/)

### Extension conflicts
- [Octotree #1139: sudden lag (excessive recalculate style)](https://github.com/ovity/octotree/issues/1139)
- [Octotree on the Mac App Store](https://apps.apple.com/us/app/octotree/id1457450145?mt=12)
- [Refined GitHub #2045: double file icons](https://github.com/sindresorhus/refined-github/issues/2045)
- [Material Icons for GitHub releases](https://github.com/material-extensions/material-icons-browser-extension/releases)
- [Refined GitHub 26.5.20 release (newreleases.io)](https://newreleases.io/project/github/refined-github/refined-github/release/26.5.20)
- [github-hovercard #140: page freeze together with Refined GitHub](https://github.com/Justineo/github-hovercard/issues/140)
