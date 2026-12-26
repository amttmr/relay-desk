# Relay Desk · Learning log

## Day 001 · HTML and the browser

- **Date and mode** — 2026-12-26 · Guided practice
- **Goal** — Display R-101 and its status. Identify the tab title, page heading, ticket heading and paragraph. This is the first step toward R1 and R8.
- **Prediction and understanding** — Learner wrote “change in template file or header html file”. We clarified that today's page lives entirely in `web/index.html`. Prediction about the visible changes and explanation in the learner's own words are pending.
- **Files and tools** — Created `web/index.html` in UTF-8 and `LEARNING_LOG.md` beside the course guide. Used Chrome 159.0.8154.113 and PowerShell 7.6.9 for verification. No packages required.
- **Repeat** — From `D:\Angular_workspace`, double-click `web\index.html` or open `file:///D:/Angular_workspace/web/index.html` in a browser. Right-click the ticket heading, choose Inspect, and expand `main` and `article` in Elements. Save edits with Ctrl+S in the editor and refresh with Ctrl+R in the browser. Close the tab to finish. No server runs.

| Check | Expected | Observed by mentor |
| --- | --- | --- |
| Source | Complete Day 001 example in UTF-8 | Matched the guide |
| Document title and page heading | Relay Desk in both places | Confirmed title in Chrome's document and h1 in the rendered page |
| Ticket and status | R-101 · Printer offline, then Status: New | Both visible in the browser screenshot |
| Structure | main contains h1 and article. The article contains h2 and p. | Confirmed in Chrome's parsed page |
| Controlled edit and repeat | Changing only the ticket description in a temporary copy affects only the smaller heading. Original still shows Printer offline. | 5 checks passed on the original, 5 on the copy with “Practice ticket”, 5 on the original again |

- **Issue and recovery** — The first sandboxed Chrome launch exited before rendering. The rerun with a temporary profile outside the sandbox passed. No HTML correction was needed.
- **Unaided work** — Pending the learner's own edit, observation and restoration.
- **Status** — Verified by mentor. Learner explanation and manual check pending.
- **Next action** — Stay on Day 001. Predict what will remain unchanged. On line 12, replace only “Printer offline” with “Wi-Fi drops”, save, reload and inspect the result. Restore “Printer offline”, save and reload. Report what changed, what stayed the same and why. Review the response before advancing.
