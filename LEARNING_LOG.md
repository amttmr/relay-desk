# Relay Desk · Learning log

## Day 001 · HTML and the browser

- **Date and mode** — 2026-12-26 · Guided practice
- **Goal** — Display R-101 and its status. Identify the tab title, page heading, ticket heading and paragraph. This is the first step toward R1 and R8.
- **Initial prediction** — Learner asked whether to edit a template or header file. We clarified that today's page lives entirely in `web/index.html`.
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

### Learner review · 2026-12-27

- **Exercise** — Learner reported “H2 text changes and everything else remains the same”. The saved file again shows “R-101 · Printer offline” and “Status: New”.
- **Understanding** — Correctly expanded HTML, distinguished document information from visible content, identified the tab title and top-level heading, and selected `<p>` for the status change. Refine the definition by distinguishing HTML structure and meaning from CSS styling.
- **Final checkpoint** — The learner connected the visible change to the DOM tree and identified `<h2>` as the only element whose text changed. On a full refresh, the browser rebuilds the DOM from the saved HTML. The tab title and main heading still show their original text because they come from separate, unchanged elements.
- **Status** — Explained and complete. The follow-up earned the remaining point for question 4, bringing the Day 001 score from 9/10 to 10/10.
- **Next action** — Learner requested Day 002 on 2026-12-28.

## Day 002 · Semantic structure and navigation

- **Date and mode** — 2026-12-28 · Guided practice
- **Goal** — Show two support requests in a queue (R1) and reach the queue using the keyboard (R8).
- **Prediction** — The learner correctly predicted that changing “Skip to queue” to “View tickets” would change the visible label and keep the destination.
- **Files and tools** — Updated the body of `web/index.html`. Preserved the document head and R-101 status. Verified with Chrome 159.0.8154.113 using a temporary profile and Node 22.19.0 for the mentor's keyboard checks. No packages installed.
- **Repeat** — From `D:\Angular_workspace`, open `file:///D:/Angular_workspace/web/index.html` in a fresh tab without a fragment. Press Tab, then Enter. Compare the address and the focus outline. Start from the same plain address in a fresh tab for each run. Close the tab to finish. No server required.

| Chrome check | Expected | Observed |
| --- | --- | --- |
| Original page | Tab focuses the link. Enter targets and focuses the queue. | The address ended in `#queue`. The focused element was `main#queue`. Chrome outlined the queue and both tickets. |
| Temporary label change | “View tickets” reaches the same destination. | The link label changed and focus moved to the same main element. |
| Temporary ID mismatch | The link cannot reach the queue. | The address still ended in `#queue`. No element matched the fragment and focus stayed on the link. |
| Original reopened | Working keyboard navigation and intact ticket content | Passed. One h1, one h2 and two h3 headings. R-101 was New and R-102 was Active. |

- **Evidence** — All four browser scenarios matched expectations. The two variations ran in temporary copies. Chrome closed after testing.

### Learner review · 2026-12-28

- **Unaided work** — Learner reported losing and restoring queue focus. The saved page uses `href="#tickets"` and `id="tickets"`. Preserved this valid variation of the guide's `#queue` example.
- **Keyboard retest** — Both Chrome checks passed. After Tab and Enter, a temporary copy with `href="#queue"` and `id="tickets"` showed `#queue` with focus still on the link. The learner's saved page showed `#tickets` with focus on `main#tickets`.
- **Initial assessment** — 8/10. Q1 earned 1/2 for defining semantic HTML. Q2–4 earned 2/2 each for distinguishing head and header, explaining negative tabindex and identifying the heading hierarchy. Q5 earned 1/2 for the working repair and focus observation.
- **Checkpoint B** — The learner predicted that the address would end in `#orders` and focus would fail to reach main. Both proposed repairs correctly matched the fragment and ID, earning the remaining point for Q5.
- **Checkpoint A** — The learner identified `<main>` as the primary content and `<article>` as independent content, earning the remaining point for Q1. In Relay Desk, these elements distinguish the queue from each self-contained ticket. A plain `<div>` alone conveys neither role.
- **Status** — Explained and complete. Final score 10/10 after both follow-ups.
- **Next action** — Wait for the learner to request Day 003.
