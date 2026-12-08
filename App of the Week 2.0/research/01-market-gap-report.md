# The Gap for a Public GitHub Chrome Extension (Dec 2026): Re-Review, Not Navigation

> **Research round 1 of 2.** The [updated report](02-four-persona-report.md) supersedes this report's product recommendation; its evidence on re-review and triage still applies. "Repo Navigator" refers to the first plan: a repository file-tree extension.

The gap worth building for is **force-push-safe re-review**: an extension that remembers exactly what *you* last reviewed on a pull request and shows only what changed since then, even after the author rebases. Add local structural triage signals for large and agent-authored PRs. GitHub only half-solves this natively, no notable extension owns it, and the evidence of demand is long-running and still being reported in November 2026. A repository tree navigator is the wrong product to lead with: GitHub ships the core features natively, and existing extensions already cover the rest.

## TL;DR

- **Build "since my last review" for real PRs.** GitHub's "changes since last review" fails on rebased or force-pushed branches. Users have reported this from 2022 through November 2026 (GitHub Community #141845 and #3478, LLVM forum, Zephyr issue #124607, which explicitly asks for "a publicly available plugin/addon"). GitHub's November 19, 2026 Overview-page preview only links old and new commits after a force-push.
- **Pair it with local, no-LLM triage for big and AI/agent PRs.** Review load is rising: Octoverse 2025 reports 43.2M merged PRs per month (+23% YoY). An Oct 2026 arXiv study found 11.8% more review rounds on AI-generated code, and a Jan 2026 study shows review effort is predictable from structural features ("what agents touch, not what they say"). An opt-in summary can use Chrome's on-device Prompt API (stable for extensions since Chrome 138).
- **Demote the tree navigator to a supporting module.** Keep the PR changed-files tree, rebuilt around "new / changed / unchanged since my review" badges, plus copy permalink. Drop the repo-wide tree, icons and recent files from the MVP, and avoid "GitHub" as the leading word of the name.

## 1. Executive summary

Position the product as a **privacy-first re-review companion for GitHub pull requests**. It is for reviewers on rebase-heavy teams and for maintainers receiving AI- and agent-generated PRs.

**What GitHub already covers:**
- Code navigation (file tree, "t" finder, symbols).
- Review queues: the new PR dashboard/inbox, GA July 9, 2026.
- Stacked PRs: GA October 6, 2026.
- CI failure explanation: Copilot "Explain error".
- Content-level AI review: Copilot code review, which can now approve PRs.

**What GitHub does not cover well:**
- **Incremental review across history rewrites.** Reviewers can't reliably see the delta since their last review once the author rebases or force-pushes.
- **Structural reviewer triage.** There is no fast, local, explainable view of what a PR touches (size, tests, workflows, lockfiles, ownership paths, author type) before you start reading.

An MV3 extension can deliver both with documented REST APIs, local storage, and no backend.

## 2. Top developer pain points (ranked, with evidence)

### P1. Re-reviewing after rebase/force-push is broken (strong, recent, multi-source)
- GitHub Community #141845 (Oct 17, 2024): "changes since last review... does not work when branches are rebased and force-pushed as the rebased commits are treated as occurring after the last review." The workaround needs CLI tools or hand-edited URLs such as `pull/123/files/<sha>..HEAD`. The thread suggests `git range-diff`.
- Zephyr RTOS issue #124607 (Nov 4, 2026) reports that "changes since last review" gives "We went looking everywhere, but couldn't find those commits." It says "this process leads to a lot of re-reviews/poorly used time, as well as people shying away from doing reviews." It also asks whether the project might "endorse and/or bear the cost of a publicly available plugin/addon on top of GitHub to handle this better."
- An LLVM Discourse thread ("Force push and rebase") says LLVM's guide tells contributors to avoid force-pushing during review because a force push makes it "really hard (impossible?) to see what changed since your last review." The thread references Community discussion #3478.
- A gitcraft project issue (Nov 6, 2026) independently lists "What changed since I last looked" as a feature and cites #3478.
- GitHub Community #7645 asks to see "changes since last view rather than all changes" when a file marked Viewed changes again.
- **Native status:** The Nov 19, 2026 changelog for the Overview-page preview says "Force-push activity now links to the old and new commits so you can compare changes." That is a step, but the evidence above shows no range-diff that separates the author's changes from upstream changes pulled in by the rebase. *Inference:* comparing old and new heads after a rebase onto a moved base will mix in upstream changes.
- At least 5 independent sources; 2 are from Nov 2026.

### P2. Review load from AI/agent PRs (strong, very recent; some figures are second-hand)
- Octoverse 2025 (GitHub, Oct 28, 2025):
  - 43.2M pull requests merged per month (+23% YoY).
  - 518.7M merged public PRs (+29%).
  - 1M+ PRs authored by the Copilot coding agent between May and Sept 2025.
- Octoverse 2026 (GitHub Blog, Oct 28, 2026) reports merged pull requests rising "from 402M to 538M to 1.3B… an average of 3.5 million a day." It also says "more than 40% of pull requests are agent-generated; agents started 110 million pull requests in September 2026."
- arXiv 2610.11179 ("Who Pays the Review Cost?", Oct 2026) cites work on 278,790 review conversations: reviewers "engaged in 11.8% more review rounds when reviewing AI-generated code."
- arXiv 2601.00753 (Jan 2, 2026) predicts review effort on agent PRs with AUC 0.957. Its conclusion: "review burden is dictated by what agents touch, not what they say." This directly supports structural, non-LLM triage.
- GitHub Blog (Andrea Griffiths, May 7, 2026), "Agent pull requests are everywhere," cites a January 2026 study finding that agent code "introduces more redundancy and more technical debt per change" while reviewers "feel better about approving it."
- GitHub's own response confirms the problem:
  - Settings to disable PRs or restrict them to collaborators (Feb 13, 2026).
  - A cap on open PRs for users without write access (Jun 17, 2026).
- The Linux Foundation Research survey "Navigating Open Source Software Development in the Generative AI Era" (announced Oct 20, 2026; 234 respondents) found that "25% of incoming pull requests (PRs) are estimated to be low-quality 'AI slop'" (OpenSSF press release). Coverage puts the figure at 31% for large projects and reports that "64% say reviews now take longer" (It's FOSS via Slashdot). I have not checked the 64% against the primary report. An earlier "52% say reviews got longer" figure from a blog appears to be a misreading: 52% is the survey's estimated reduction in code-authoring time (DevOps.com, Oct 22, 2026).

### P3. Large-PR "Files changed" performance (strong but long-running; partially addressed)
- Community #39341 ("Bad Performance in Pull Request File Tree"): "Just marking a file as viewed takes around 5 seconds" (Mar 2024).
- Community #33663: "Above 50 files changed the UI becomes unusable." A GitHub staff reply says the "virtualized experience is now enabled by default" for the largest PRs, but later comments still report that teams "can't even see the file changes."
- Community #170758 (Aug 23, 2025): GitHub on Safari is "unusable" for PRs with more than a thousand changed lines. A fix landed later.
- Community #10830 comment (Oct 20, 2025): "holy hell is the website performance slow."
- HN (2025): "teammates... will sometimes say 'I'll approve once it loads for me...'"
- *Assessment:* real pain, but GitHub is actively fixing it, and an extension running inside the same slow page can't fix GitHub's rendering. An extension-owned side panel can still give a fast, API-backed changed-files index.

### P4. Notification overload (medium-strong; native changes underway)
- Community #186939 (Feb 12, 2026): some watched repos generate "~1k notifications in a 24 hours period," and the inbox has a 5k limit.
- Community #39688: complaints about GitHub's own "Overwhelmed by notifications?" nudges.
- A personal blog (Apr 19, 2026) says inbox triage is "like achieving inbox zero. Constant work."
- A devactivity write-up of a Community thread asks for exclusion filters: "show me everything except X."
- **Native:** the Nov 24, 2026 changelog changes subscription semantics from Dec 1 (unsubscribes now stick, and team mentions follow current membership). The PR inbox went GA Jul 9, 2026.

### P5. Extension breakage from GitHub UI churn (strong, directly relevant to launch risk)
- Refined GitHub pinned issue #10381 (Nov 7, 2026), "Features broken by new PR Overview Page": "effectively no feature works there anymore."
- Related Refined GitHub issues: #10065 "Features broken on new PR list" (Sep 10, 2026) and #10253 "GitHub Classageddon" (Oct 16, 2026).
- Octotree reviews, as summarized by chrome-stats: users find GitHub's native tree makes it redundant, Pro is required for company/Enterprise accounts, and the tree sometimes disappears. One review voices fear of token misuse after a rate-limit prompt. The recent rating average is 4.00 against 4.52 overall.

### P6. CI failure triage (medium; largely served natively)
- Logs are "long, complex and unstructured" (arXiv 2501.16495, Jan 2025).
- **Native:** Copilot "Explain error" on failed checks went GA Jan 15, 2025 (counts against Copilot Free chat limits). The GitHub Changelog (May 18, 2026, "One-click fixes for failing Actions with Copilot cloud agent") says: "When a GitHub Actions job fails, Copilot Business and Copilot Enterprise subscribers can now ask Copilot cloud agent to fix it in one click." It was extended to Pro, Pro+ and Max (Jun 4, 2026) and to GitHub Mobile (Jul 23, 2026).
- Little room for differentiation.

### P7. Personal review queue / "what's waiting on me" (now mostly native)
- **Native:** the PR dashboard inbox (preview Mar 26, opt-out preview Apr 23, GA Jul 9, 2026) covers "Needs your review", "Needs your teams review", "needs fixing" and "ready to merge", with unread indicators.
- Many small Chrome extensions also exist (PR Seen, Pullwatch, PR Radar, and others).
- Low differentiation.

### P8. Code ownership visibility (weak evidence)
- CODEOWNERS auto-requests reviewers, and the new Files changed view has a "Files owned by me" filter (seen in Community #163932).
- I found little 2025–26 evidence of unmet demand. Treat it as a feature inside triage, not a product.

## 3. Coverage matrix

| Pain point | Native GitHub (Dec 2026) | Refined GitHub | Octotree / Gitako / GitHub Tree Navigator | Other extensions / tools |
|---|---|---|---|---|
| P1 Re-review after force-push | **Partial**: "changes since last review" fails on rebases; Nov 19, 2026 preview links old/new commits after force-push | **Unsolved** (no evidence of a range-diff feature) | **Unsolved** | Reviewable-style tools offer per-file review state off-platform; no notable Chrome extension found (*not exhaustively verified*) |
| P2 AI/agent PR triage | **Partial**: Copilot code review (approvals since Sep 1, 2026), PR access limits, review-effort levels; no structural, explainable reviewer triage view | Unsolved | Unsolved | Small AI reviewer extensions send code to external LLMs (per the earlier extension-comparison report) |
| P3 Large-PR performance | **Partial**: virtualization for the largest PRs; complaints persist | Unsolved (adds DOM work) | Partial (PR tree in Octotree/Gitako; same page) | — |
| P4 Notification overload | **Partial**: Dec 1, 2026 semantics change, inbox filters (include-only) | Partial (e.g., mark unread) | — | Many small inbox tools |
| P6 CI failure triage | **Mostly solved** (Explain error, Fix with Copilot) | Partial (CI status icons) | — | — |
| P7 Review queue | **Solved** (PR inbox GA Jul 9, 2026) | Partial | — | PR Seen, Pullwatch, etc. |
| P8 Ownership | **Partial** ("Files owned by me", auto-requests) | — | — | — |
| Repo tree / file navigation | **Solved** (tree, "t", symbols) | Partial | **Solved** (redundancy cited in Octotree reviews) | Material Icons for GitHub |

## 4. Opportunity scoring (1–5; higher is better; for "obsolescence risk", 5 = low risk)

| # | Opportunity | Evidence | Pain | Differentiation | Feasibility | Privacy/policy safety | Obsolescence (5 = low risk) | Total |
|---|---|---|---|---|---|---|---|---|
| A | **Force-push-safe "since my last review" interdiff + local review checkpoints** | 5 | 5 | 5 | 3 | 5 | 3 | **26** |
| B | **Structural triage card for large/agent PRs** (size, tests ratio, workflows/lockfiles/generated, sensitive paths, author association, bot/agent) | 4 | 4 | 4 | 5 | 5 | 3 | **25** |
| C | Fast side-panel changed-files index for huge PRs | 4 | 4 | 3 | 4 | 5 | 2 | 22 |
| D | Opt-in on-device summary of the interdiff (Prompt API) | 2 | 3 | 4 | 3 | 4 | 3 | 19 |
| E | Notification exclusion filters / auto-done for merged PRs | 3 | 3 | 2 | 3 | 4 | 2 | 17 |
| F | Cross-org review queue | 3 | 3 | 1 | 4 | 4 | 1 | 16 |
| G | CI failure explainer | 3 | 3 | 1 | 3 | 3 | 1 | 14 |
| H | Repo tree navigator (first plan) | 2 | 2 | 1 | 4 | 5 | 1 | 15 |

**Why A wins:**
- It has the longest record of documented complaints.
- One OSS project explicitly asked for an add-on.
- GitHub's latest step (commit links) leaves the hard part unsolved.
- It works with locally stored state, which GitHub's server-side model has not provided.

**Why B pairs with A:**
- It is cheap, explainable and research-backed.
- It needs no code to leave the browser.

**Why C, D, E and H are not the lead:**
- C is a delivery surface for A, not a product.
- D is a speculative enhancement.
- E (notifications) would also violate the single-purpose framing if bundled.
- H is commoditized.

## 5. Recommended positioning, MVP, keep/change/drop, roadmap

**Target user:** engineers who review PRs on GitHub.com every day, especially on rebase/force-push teams (LLVM- and Zephyr-style workflows), and OSS maintainers triaging AI- and agent-authored PRs.

**Value proposition:** "See exactly what changed since *you* last reviewed a pull request, even after a rebase, and know what a PR touches before you read a line, all computed locally in your browser."

**Working name:** something like "Interdiff: PR Re-Review" with "for GitHub" used only descriptively in the listing subtitle. The reason is in §7.

**MVP (5 features):**
1. **Review checkpoints (local).**
   - Automatically record the PR head SHA and per-file blob SHAs when you submit a review, or when you click "Checkpoint."
   - Optionally cache the text of files you viewed, capped by size, so old content survives even if the force-pushed commits become unreachable.
   - Store everything in `chrome.storage.local`.
2. **Since-my-checkpoint interdiff.**
   - Per-file diff between your checkpointed content and the current head, computed locally with a bundled diff library.
   - Content-addressed blob SHAs make "unchanged" files trivially detectable even after a rebase.
3. **Change-aware changed-files panel.**
   - A side panel (or injected list) badging each file as *new since checkpoint*, *changed since checkpoint*, *unchanged*, or *likely rebase-only*.
   - "Likely rebase-only" is a heuristic: the file's change matches the base branch. Label it as such.
   - Includes keyboard navigation, copy path/permalink, and jump-to-file.
4. **Structural triage card.**
   - Shows lines and files changed, test-file ratio, and touched `.github/workflows`, lockfiles and generated/vendored paths.
   - Shows CODEOWNERS-matched paths, the author association (e.g., first-time contributor), and whether the author is a bot/agent.
   - Every signal is explainable; no LLM.
5. **Optional on-device "what changed" summary.**
   - Off by default; uses Chrome's Prompt API only when `availability()` reports the model is ready, and is hidden otherwise.

**Keep / change / drop from "Repo Navigator":**

| Item | Decision | Reason |
|---|---|---|
| PR changed-files tree | **Keep and change**: rebuild around checkpoint status badges | Becomes the primary UI for A/C |
| Copy path/permalink | **Keep** | Cheap; useful inside review comments |
| Local fuzzy search | **Change**: scope to the PR's changed files | Native "t" covers repos |
| Lazy loading for huge trees | **Change**: apply to huge PR file lists (pagination) | Repo-tree truncation (100,000 entries / 7 MB) matters less for PRs |
| Branch/tag awareness | **Change**: handle base/head and stacked-PR layers | Stacks GA Oct 6, 2026 |
| Repo-wide tree sidebar | **Drop from MVP** (possible separate extension later) | Native + Octotree/Gitako; single-purpose policy |
| Original file icons | **Drop** | Material Icons for GitHub exists; no demand signal |
| Recent files | **Drop** | Weak evidence |
| Raw/blame/history links | **Drop** | Native |
| Optional fine-grained PAT, no backend, minimal permissions | **Keep** (core differentiator) | Trust gap seen in Octotree reviews |

**Roadmap (later):**
- v1.1: per-layer checkpoints for stacked PRs, and per-file private notes.
- v1.2: GitHub Enterprise Cloud/Server via optional host permissions (a known Octotree paywall pain).
- v1.3: Firefox/Edge.
- v2: opt-in BYO-key LLM review of the *interdiff only*, plus optional team-shared checkpoints posted as a PR comment (explicit consent).

**Differentiation:**
- **Versus GitHub Tree Navigator, Gitako and Octotree:** they navigate code; this tracks *your review state across history rewrites*. None of them claims re-review or triage.
- **Versus Refined GitHub:** it makes 200+ broad tweaks and is currently absorbing breakage from the new PR pages. This is one deep workflow with a side-panel UI that depends less on GitHub's DOM.
- **Versus Copilot code review:** Copilot judges code content server-side. This tool is local, deterministic and reviewer-centric, and it complements Copilot rather than competing with it.

## 6. Feasibility, privacy and Chrome Web Store policy notes (MVP)

**APIs (documented REST; exact fields should be confirmed during build):**
- Pull request details (head/base SHAs).
- PR files list (paginated).
- Reviews (each review's commit).
- Issue timeline (force-push events with before/after SHAs).
- Compare.
- Git trees/blobs and contents.

**Rate limits (GitHub Docs):**
- 60 requests/hour unauthenticated (per IP).
- 5,000/hour with a personal token.
- Secondary limits of 100 concurrent requests and 900 points/minute.
- A typical PR open should cost a handful of calls plus one per changed file that is actually diffed. Cache by SHA.
- Unauthenticated mode is only realistic for occasional public-repo use. Prompt for an optional fine-grained read-only token.

**Durability:**
- Old force-pushed commits may become unreachable (users report "couldn't find those commits"). Local caching of viewed file content at checkpoint time is the mitigation.
- The cache must be size-capped and user-clearable.

**DOM fragility:**
- Do the heavy work in an extension-owned side panel, and keep injected UI to a small entry button plus optional badges.
- Refined GitHub's Nov 2026 breakage shows how costly deep DOM coupling is.

**Chrome Web Store policy:**
- Single purpose: "An extension must have a single purpose that is narrow and easy to understand." Frame it as "pull-request re-review", and keep notifications and repo-tree features out.
- MV3 forbids remotely hosted code: "an extension can only execute JavaScript that is included within its package." Bundle the diff library.
- Request "the narrowest permissions necessary": `storage`, `sidePanel`, and host access to `github.com` and `api.github.com` only.
- Even a no-backend extension that reads PR data and stores a token handles user data, so publish a privacy policy and the Limited Use disclosure.

**On-device AI:**
- Chrome's Prompt API page (last updated Oct 21, 2026) lists extensions as stable from Chrome 138 and the web from Chrome 148.
- Requirements:
  - Windows 10/11, macOS 13+, Linux or Chromebook Plus.
  - "At least 22 GB of free space."
  - GPU "strictly more than 4 GB of VRAM" or CPU with "16 GB of RAM or more and 4 CPU cores."
  - No Android/iOS.
- Google states that "No data is sent to Google or any third party when using the model." Treat the feature as an optional bonus.

**Risk of GitHub shipping it natively:**
- Medium. GitHub is actively iterating on the PR Overview (Nov 5, Nov 19 and Dec 3, 2026 updates) and added force-push commit links.
- Mitigation: lead with local, personal checkpoints and range-diff-style classification. GitHub's server-side "since last review" has not offered these for years.

## 7. Public-launch considerations

- **Ratings drivers:**
  - Refined GitHub is free/MIT and very active, and removes features once GitHub ships them.
  - Octotree's negative reviews cluster on redundancy with native features, the paywall for Enterprise, sidebar glitches, and token/rate-limit trust.
  - Ship free, open-source, with no account and a visible "no data leaves your browser" statement.
- **Breakage:** budget for fast fixes after GitHub UI changes. Keep the side panel functional even when injection fails.
- **Naming:**
  - GitHub's logo guidance says: "Don't Name your projects, domains, or products with anything that implies GitHub's endorsement."
  - It also says not to use GitHub logos as your product icon.
  - Use an original name and icon, add "for GitHub" descriptively, and state "not affiliated with GitHub."
- **Discoverability:** target store search terms reviewers use ("pull request review", "force push", "rebase", "interdiff", "code review"). Seed in the communities that asked: the LLVM, Zephyr and Community #141845/#3478 threads.
- **Freemium:** not recommended at launch. Octotree's Pro gating draws complaints, and trust is the differentiator. Revisit paid team features (shared checkpoints, Enterprise Server) after traction.

## 8. Open questions, unverified items and risks

- **Not verified by me:**
  - The earlier extension-comparison report's figures for Refined GitHub, Gitako, Material Icons, ZenHub, GitHub Tree Navigator and Enhanced GitHub.
  - The GitHub Copilot Chrome extension details.
  - Octotree's listing showed 4.5★ / 200,000 users / v9.3.2 (Oct 4, 2026). An older snapshot showed 4.9★, and chrome-stats shows a 4.52 overall and 4.00 recent average. Ratings fluctuate, so cite with dates.
- **Corrections and additions to the earlier extension-comparison report:** it omits several 2026 native changes that matter here:
  - PR dashboard GA (Jul 9).
  - Stacked PRs GA (Oct 6).
  - New PR Overview page preview (Nov 5) with force-push commit links (Nov 19).
  - Notification semantics change (from Dec 1).
  - PR access limits (Feb 13, Jun 17).
  - Copilot code review approvals (Sep 1).
- **Figures now confirmed:**
  - The Linux Foundation survey's 25% figure is confirmed by the OpenSSF press release (Oct 2026). The 64% "reviews take longer" figure comes from secondary coverage.
  - Octoverse 2026 is confirmed by the GitHub Blog (Oct 28, 2026): 1.3B merged PRs for Oct 2025–Sep 2026 and "more than 40% of pull requests are agent-generated."
- **Technical unknowns:** retention of unreachable force-pushed commits on GitHub; the exact accuracy of rebase-only classification; and API field details. Prototype on real rebased PRs (e.g., from LLVM) before committing.
- **Market risk:** the demand is concentrated among rebase-workflow teams. Merge-commit and squash workflows already get usable native "changes since last review." Validate with a landing page or a post in the cited threads before investing heavily.

## Sources

Sources named in the text without a link below can be found by their titles.

### Re-review after rebase or force-push
- [GitHub Community #141845: Allow changes since last review to work with rebased branches](https://github.com/orgs/community/discussions/141845)
- [GitHub Community #7645: Show changes since last view rather than all changes](https://github.com/orgs/community/discussions/7645)
- [Zephyr issue #124607: Reviewing of rebased and force-pushed PRs](https://github.com/zephyrproject-rtos/zephyr/issues/124607)
- [LLVM Discourse: Force push and rebase](https://discourse.llvm.org/t/force-push-and-rebase/73766)
- [gitcraft issue #35: Ideas for reviewing pull requests](https://github.com/JKamsker/gitcraft/issues/35)
- [GitHub Changelog, Nov 19, 2026: Improvements on the pull request overview](https://github.blog/changelog/2026-11-19-improvements-on-the-pull-request-overview-in-public-preview/)
- [Bitbucket issue BCLOUD-23298: "Changes since last review" with merge commits](https://jira.atlassian.com/browse/BCLOUD-23298)
- [understandable.dev: Git rebase vs git merge](https://understandable.dev/deep-dives/git-rebase-vs-git-merge-never-force-push-again/)

### Review load from AI and agent pull requests
- [arXiv 2610.11179: Who Pays the Review Cost?](https://arxiv.org/html/2610.11179v1)
- [arXiv 2601.00753: Early-Stage Prediction of Review Effort in AI-Generated Pull Requests (Emergent Mind)](https://www.emergentmind.com/papers/2601.00753)
- [GitHub Blog: Agent pull requests are everywhere. Here's how to review them.](https://github.blog/ai-and-ml/generative-ai/agent-pull-requests-are-everywhere-heres-how-to-review-them/)
- [GitHub Changelog, Feb 13, 2026: Repository settings for pull request access](https://blog.github.com/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/)
- [Forbes: 10 key takeaways from GitHub Octoverse 2025](https://www.forbes.com/sites/janakirammsv/2025/11/01/10-key-takeaways-from-github-octoverse-2025-report/)
- [Tekta: GitHub Octoverse 2025 analysis](https://www.tekta.ai/reports/github-octoverse-ai-2025)
- Secondary coverage: [GIGAZINE](https://gigazine.net/gsc_news/en/20260618-github-limit-pull-request/) · [Danilchenko](https://www.danilchenko.dev/posts/2026-04-11-github-ai-agents-pull-requests/) · [StackChief](https://stackchief.com/blog/AI%20Slop%20Pull%20Requests%20Study%202026:%20Why%20Maintainers%20Close%20Them) · [Rockstar Developer University](https://rockstardeveloperuniversity.com/open-source-contribution-statistics/) · [PR Lens](https://prlens.dev/guides/how-to-review-copilot-coding-agent-pull-requests) · [SmartScope](https://smartscope.blog/en/blog/github-copilot-human-code-review-still-necessary-openai-2026/)

### Large pull-request performance
- [GitHub Community #39341: Bad performance in the pull request file tree](https://github.com/orgs/community/discussions/39341)
- [GitHub Community #33663: Pull request page becomes slow when the PR is big](https://github.com/orgs/community/discussions/33663)
- [GitHub Community #170758: The GitHub website is extremely slow on Safari](https://github.com/orgs/community/discussions/170758)
- [GitHub Community #10830: Very difficult to review large PRs](https://github.com/orgs/community/discussions/10830)
- [Hacker News: The GitHub website is slow on Safari](https://news.ycombinator.com/item?id=45037365)
- [GitHub Community #163932: Improved "Files changed" experience feedback](https://github.com/orgs/community/discussions/163932)

### Notifications
- [GitHub Community #186939: Handling notifications from highly active repositories](https://github.com/orgs/community/discussions/186939)
- [GitHub Community #39688: "Overwhelmed by notifications?" Please stop](https://github.com/orgs/community/discussions/39688)
- [Andrew Huth: Two kids and too many GitHub notifications](https://andrewhuth.substack.com/p/two-kids-and-too-many-github-notifications)
- [devactivity: The need for GitHub notification exclusion filters](https://devactivity.com/insights/streamlining-your-inbox-why-exclusion-filters-are-a-key-software-development-measurement-for-productivity/)
- [GitHub Changelog, Nov 24, 2026: More predictable notifications](https://github.blog/changelog/2026-11-24-more-predictable-notifications-on-github-com/)
- Secondary coverage: [shaiksaimeera.in](https://shaiksaimeera.in/blog/github-notification-rules-are-changing-what-devops-and-security-teams-should-review-before-december/) · [CodeLab on note.com](https://note.com/codelab_hwata/n/ne782db045ce0?hl=en)

### Extensions and breakage
- [Refined GitHub #10381: Features broken by the new PR Overview page](https://github.com/refined-github/refined-github/issues/10381)
- [Refined GitHub issues](https://github.com/refined-github/refined-github/issues)
- [chrome-stats: Octotree reviews](https://chrome-stats.com/d/bkhaagjahfmjljalopjnoealnfndnagc/reviews)
- [Chrome Web Store: Octotree](https://chromewebstore.google.com/detail/octotree-github-code-tree/bkhaagjahfmjljalopjnoealnfndnagc) · [search results](https://chromewebstore.google.com/search/octotree)
- [Chrome Web Store: PR Seen](https://chromewebstore.google.com/detail/pr-seen-%E2%80%93-review-queue-fo/jnjofocaeganadppbhpjdiojnocgbljc)
- [crosscheck.cloud: Best Chrome extensions for developers 2026](https://crosscheck.cloud/blogs/best-chrome-extensions-developers-2026/)

### CI failures
- [arXiv 2501.16495: Explaining GitHub Actions failures with large language models](https://arxiv.org/html/2501.16495v1)
- [GitHub Changelog, Jan 15, 2025: Copilot users can ask about a failed Actions job](https://blog.github.com/changelog/2025-01-15-copilot-users-can-ask-about-a-failed-actions-job-ga/)
- [GitHub Docs: Troubleshooting workflows](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows)

### Native GitHub changes in 2026
- [GitHub Changelog, Mar 26, 2026: New pull requests dashboard in public preview](https://blog.github.com/changelog/2026-03-26-new-pull-requests-dashboard-is-in-public-preview/)
- [GitHub Changelog, Apr 23, 2026: Global pull requests dashboard moves to opt-out preview](https://github.blog/changelog/2026-04-23-global-pull-requests-dashboard-moves-to-opt-out-public-preview/)
- [GitHub Changelog, Jul 9, 2026: New pull requests dashboard generally available](https://blog.github.com/changelog/2026-07-09-new-pull-requests-dashboard-is-now-generally-available/)
- [GitHub Changelog, Oct 6, 2026: Stacked pull requests generally available](https://blog.github.com/changelog/2026-10-06-stacked-pull-requests-generally-available/)
- [GitHub Changelog](https://blog.github.com/changelog/) · [changelog digest, week of 2026-11-29](https://github.com/Reefact/conventional-comments-toolkit/issues/226)
- [GitHub Docs: Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)
- [GitHub Docs: About code owners](https://docs.github.com/en/enterprise-server@3.7/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
- Secondary coverage: [techbytes](https://techbytes.app/posts/improvements-on-the-pull-request-overview-in-public-preview/) · [WindowsForum](https://windowsforum.com/news/github-pull-request-overview-preview-puts-merge-blockers-and-actions-up-front.451098/) · [DEV Community](https://dev.to/gioboa/githubs-november-refresh-a-new-pull-request-page-and-issue-statuses-334n) · [ccleaks](https://ccleaks.com/news/how-to-use-github-stacked-pull-requests-oct-2026)

### Platform, policy and naming
- [GitHub Docs: Git trees REST API](https://docs.github.com/en/rest/git/trees)
- [GitHub Docs: Rate limits for the REST API](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)
- [Chrome Web Store: Program Policies](https://developer.chrome.com/docs/webstore/program-policies/policies)
- [Chrome Web Store: Limited Use](https://developer.chrome.com/docs/webstore/program-policies/limited-use)
- [Chrome for Developers: What is Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3) · [MV3 overview source](https://github.com/GoogleChrome/developer.chrome.com/blob/main/site/en/docs/extensions/mv3/intro/mv3-overview/index.md)
- [Chrome for Developers: Built-in AI APIs](https://developer.chrome.com/docs/ai/built-in-apis)
- [Chrome for Developers: The Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
- [GitHub logos and brand toolkit](https://github.com/logos)
- [GitHub Community #157240: Clarification about the GitHub logo usage policy](https://github.com/orgs/community/discussions/157240)
