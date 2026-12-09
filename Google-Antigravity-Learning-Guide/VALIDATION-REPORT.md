# Validation report

Package **Google-Antigravity-Learning-Guide**, built on December 9, 2026 from research dated December 8, 2026.

## Results

| Check | How it was checked | Result |
|---|---|---|
| Research content preserved | Every page is generated from one data file transcribed from the research; see the coverage list below | **Pass** |
| Internal links | 1369 links in 22 Markdown files resolved, in the build and again in the extracted ZIP | **0 broken** |
| Section anchors | 225 headings slugged with GitHub’s rules; every `#anchor` link checked | **0 missing** |
| Images and graphics | 70 SVG assets: every `src` exists and every asset is used | **0 missing, 0 unused** |
| External links | 78 unique web addresses compared with the research’s own source list | **All from the research, except github.com and github.com/new in the upload guide** |
| Mermaid diagrams | 19 diagrams rendered with Mermaid CLI 11.16.0 (the real Mermaid engine) | **19 of 19 rendered** |
| SVG files | XML parsed; viewBox and title present; no scripts, external references or foreignObject | **70 of 70 pass** |
| Text fit in graphics | Every label measured with DejaVu Sans, a wider fallback font than SF Pro or Segoe UI | **0 overflows** |
| Text contrast in graphics | 496 text elements rendered in Chromium; the background under each one sampled; 5th-percentile WCAG ratio against 4.5:1 (3:1 for large text) | **0 failures; lowest ratio 4.98:1** |
| GitHub-safe HTML | Only p, a, img, br, kbd, sub, details, summary and b; opening and closing tags balanced; no stray angle brackets | **Pass** |
| Unfinished content | No unfilled template tokens and no placeholder files | **0 found** |
| ZIP integrity | 92 files extracted to a fresh folder; SHA-256 of every file compared with the build; all link and image checks re-run | **Identical** |
| Upload-friendly size | 92 files in 17 folders; largest Guide.md (46 KB); no hidden files or empty folders | **Pass** |

## Where the research ended up

- Bottom line and the three key points → [Guide overview](Guide.md#overview)
- Versions and method → [References](References/README.md#versions-checked); versions also on the [platforms page](01-Getting-Started/Platforms-IDE-App-CLI.md#versions-this-guide-is-checked-against)
- Platform lineup, IDE vs App vs CLI, recommendation, look-alike tools, external tools → [Which Antigravity should I use?](01-Getting-Started/Platforms-IDE-App-CLI.md)
- Lead-by-lead verification and outdated sources → [References](References/README.md#lead-by-lead-verification), [Troubleshooting](Troubleshooting/README.md#when-a-tutorial-does-not-match-your-screen)
- Requirements, install steps, supporting software, work laptops, plan tiers → [Windows setup](01-Getting-Started/Windows-Setup.md)
- Roadmap, effort, 30/60/90-day schedules, week plan, other paces → [Guide](Guide.md#roadmap)
- All 83 lessons → [Guide lesson index](Guide.md#lesson-index) and each module’s lesson plan
- IDE map, Git flow, agent loop, decision tree, UI vs terminal, cheat sheet → Modules 02, 03, 04 and 07, [Cheat sheets](Cheat-Sheets/README.md), [Troubleshooting](Troubleshooting/README.md)
- Progress tracker and handover templates → [Start here](START-HERE.md#progress-tracker)
- Resources R1–R21 and videos Y1–Y5 → [References](References/README.md#resource-library), the Guide and each module
- Lesson P0-L01, all 20 parts → [Lesson P0-L01](01-Getting-Started/Lesson-P0-L01.md)
- Caveats → [Guide](Guide.md#known-limitations) and [References](References/README.md#caveats)
- Every cited web address → [Source register](References/Source-Register.md)

## What could not be verified

1. **Live GitHub rendering was not tested.** The build environment has no internet access. The package uses only features GitHub documents (relative links, `<details>`, `<kbd>`, alerts, Mermaid code blocks, SVG images). The previews were rendered locally with Chromium and GitHub-like styles, which are close to GitHub but not identical.
2. **External links were matched, not opened.** Every address comes from the research, but availability today was not re-checked.
3. **Mermaid version.** Diagrams were validated with Mermaid CLI 11.16.0; GitHub’s own Mermaid version may differ slightly.
4. **Fonts in graphics.** Graphics use the system font (SF Pro on Apple devices, Segoe UI on Windows, Inter or Arial elsewhere), so spacing varies slightly by platform. Text fit was checked against a wider fallback font.
5. **No real application screenshots.** The research only linked Google-hosted images, so the guide uses clearly labelled illustrative diagrams plus links to the official screenshots. The requested `assets/screenshots/` folder is omitted, because Git cannot store an empty folder.
6. **Lessons.** Only Lesson P0-L01 is written in full in the research. The other 82 lessons appear as syllabus entries (ID, prerequisite, difficulty, priority, mapped resources), ready to be taught one at a time.
7. **GitHub upload steps** come from general knowledge, not from the research. Button names may differ slightly.
8. **Videos.** YouTube durations, chapters and upload dates remain unverified, as in the research.
9. **Authored content is labelled.** Prompt Library section B, the Git glossary, the MCP definition and the example prompts carry the “Authored” badge.
10. **Research conflicts are shown, not resolved:** the CLI version, /goal and /schedule in the IDE, Open VSX (community sources only) and custom agents in the IDE.

## Changes to the requested folder structure

- Module order follows the research’s prerequisites, so Git and GitHub (03) comes before Agentic AI (04).
- Phase 5 (extensions) lives in 06-MCP-and-Integrations; Phase 11 lives in a new `Projects/` folder; Phase 12 lives in 08-Advanced-Workflows.
- `assets/screenshots/` is omitted (see limitation 5).
- This report was added at the repository root.

<p align="center"><a href="Guide.md">Back to the Learning Command Center</a></p>
