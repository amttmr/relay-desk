# Relay Desk · Learning log

**Daily revision notes** — [Open the Word guide](./Angular-Revision-Notes.docx). After each completed lesson, update this same document alongside the log. Use a numbered day heading, concise definitions, a Relay Desk example and a quick question with its answer. Preserve existing notes and edits. Check the layout in Word and record the last day covered here.

**Revision guide updated through Day 004** — Days 001–004 each have a dedicated page.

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
- **Next action** — Learner requested Day 003 on 2026-12-28.

## Day 003 · Forms and native constraints

- **Date and mode** — 2026-12-28 · Guided practice
- **Goal** — Collect a ticket title and priority with visible labels and browser validation (Week 01 · R1, R8). Follow a valid GET submission to the address bar and check whether the queue changes.
- **Prediction** — Learner predicted “it will move focus to text box” when clicking the Title label. Confirmed in Chrome.
- **Files and tools** — Inserted a form after the Queue heading in `web/index.html`. Kept the learner's `#tickets` shortcut and both tickets. The mentor used Chrome 159.0.8154.113 and Node 22.19.0 for browser checks. No dependencies installed.
- **Repeat** — From `D:\Angular_workspace`, open `file:///D:/Angular_workspace/web/index.html`. Click Title, type `VPN` manually and press Create. Extend the title to `VPN drops`, choose high, press Create and reload. Inspect the address and count the tickets. Close the tab to finish. No server required.

| Check | Expected | Observed in Chrome |
| --- | --- | --- |
| Day 002 navigation | Tab and Enter reach the queue | Focus reached main#tickets, then Tab reached Title |
| Label and defaults | Clicking Title focuses the input. Priority begins at normal. | Both matched. Priority also had a visible associated label. |
| Empty or short title | Browser blocks submission | Empty triggered required. VPN triggered the 5-character minimum hint. No query appeared. |
| Valid title and high priority | Both names and values appear in the address | `?title=VPN+drops&priority=high` |
| Reload after submission | Only the original tickets remain | R-101 New and R-102 Active after submission and reload |
| Upper bound | At most 80 characters | Chrome kept 80 of 81 typed letters |
| Five spaces | Compare native validation with meaningful text | Chrome accepted five spaces. The original length was 5 and the trimmed length was 0. |

- **Evidence** — 15/15 browser checks passed, including the whitespace case. No page corrections required. Chrome closed after testing.

### Learner review · 2026-12-28

- **Exercise** — The learner explained that five spaces pass the length check because each space counts. Trimming leaves an empty title. The form does not trim automatically. Application code must trim the value and validate the result.
- **Assessment** — 10/10 across five answers. The learner connected form submission with validation, distinguished the unique input ID from the submitted field name across Q2 and Q4, explained the three constraints and identified why the static queue stays unchanged. The form groups controls and the browser submits their named values using GET.
- **Status** — Explained and complete. No changes to the form were needed.
- **Next action** — Learner requested Day 004 on 2026-12-28.

## Day 004 · CSS cascade, box model and focus

- **Date and mode** — 2026-12-28 · Guided practice
- **Goal** — Use CSS to separate ticket content visually, understand which styling rule wins and follow keyboard focus (Week 01, R1 and R8).
- **Prediction prompt** — Where will extra space appear if the padding on both cards increases?
- **Files and tools** — Linked the new `web/styles.css` from the head of `web/index.html`. Preserved the form, queue and `#tickets` link. Mentor checks used Chrome 159.0.8154.113 and Node 22.19.0. No packages installed.
- **Repeat** — Open `file:///D:/Angular_workspace/web/index.html` in a fresh tab. Press Tab twice to reach Title. Right-click the first ticket heading, choose Inspect, select the enclosing article and open Computed. Read the padding, border and margin in the box model. Close the tab when done. No server required.

| Browser check | Expected | Observed |
| --- | --- | --- |
| Cards and focus | Rounded cards, blue headings and visible keyboard focus | Both headings used #174797. The link, input, dropdown and button each showed a 3px blue outline with a 3px offset. |
| Box model | Padding sits inside the border | Each article had 16px padding, 1px border and 0px margin. Temporarily doubling padding moved the left edge of the heading from 17px to 33px inside the outer edge. The gap between cards stayed at 0px. |
| Assigned width | Border-box includes both padding and border | A temporary 300px card left 266px for content. |
| Cascade | Compare specificity, then source order for tied selectors | Tested later rules in memory, removed both experiments and confirmed the original blue headings. |
| Regression | Layout fits and earlier interactions work | No horizontal overflow at 360px and 1280px. The skip link reached main#tickets. VPN was blocked and VPN drops with high submitted the expected query. Both tickets remained. |

- **Issue and rerun** — Doubling padding triggered a vertical scrollbar in a short test window. The first width assertion missed the 15px scrollbar. Corrected the test to use available width and repeated in a taller window. All 24 checks passed. No test styles were saved. Chrome closed after testing.

### Learner review · 2026-12-29

- **Exercise** — The learner added a later red `h3` rule and explained that `article h3` kept both ticket headings blue because it is more specific. The mentor removed the remaining experiment and verified that the saved CSS matched the Day 004 example after normalizing whitespace.
- **Initial assessment** — 8/10. Full credit for Q1, Q3, Q4 and Q5. The learner correctly calculated 400px total and 350px content with border-box, and 450px total with content-box.
- **Final checkpoint** — The learner chose padding for space between the text and the card border and margin for space between cards. Q2 earned 2/2.
- **Status** — Day 004 complete. Final score 10/10. Added the CSS notes, specificity experiment and box model calculation to the Word guide and checked all four pages in Word.
- **Next action** — Learner requested Day 005 on 2026-12-29.

## Day 005 · Grid, Flexbox and media queries

- **Date and mode** — 2026-12-29 · Guided practice and Week 01 demonstration
- **Goal** — Display the same two tickets across screen sizes and keep the form usable with a keyboard and at 200% zoom (R1 and R8).
- **Prediction prompt** — What happens to the two columns when a 1280px viewport is zoomed to 200%?
- **Files and tools** — Grouped both articles inside `div.tickets` in `web/index.html`. Updated `web/styles.css` with Grid, Flexbox, input sizing, a 48rem media query and long-word wrapping. Preserved `main#tickets` and the form. Verified with Chrome 159.0.8154.113 and Node 22.19.0. No packages installed.
- **Repeat** — Open `file:///D:/Angular_workspace/web/index.html` from `D:\Angular_workspace`. In Chrome press F12 and Ctrl+Shift+M. In Responsive mode try widths 360 and 1280 at normal page zoom. Exit device mode, close DevTools and try Chrome page zoom at 200%. Reset with Ctrl+0. Close the tab to finish. No server required.

| Mentor check | Expected | Observed |
| --- | --- | --- |
| 360 CSS px | Cards stack and controls wrap | One 328px column, 16px gap. Priority and Create both fit on the second line. Also passed at 320px. |
| 1280 CSS px | Two equal cards | Two 616px columns and a 16px gap. All form controls fit on one line. |
| Breakpoint at the default font size | 48rem starts at 768px | One column at 767px and two at 768px. |
| Same desktop window at 200% zoom | Narrower CSS viewport | 640 CSS px, one 608px column. Create remained visible and keyboard reachable. |
| Long unbroken heading | Wrap within the card | The test title wrapped without horizontal overflow at 320, 360 and 1280px and at 200% zoom. The original heading was restored. |
| Earlier features | Keyboard shortcut, focus and form still work | The skip link focused main, then Tab reached Title. VPN failed validation. VPN drops with high submitted the expected query. Both tickets remained. |

- **Failure and rerun** — Disabling wrapping in memory caused the heading to overflow on desktop and the entire page to overflow on narrow screens. Expanded the test to check both. All 45 checks passed on the final run. No test overrides were saved. Chrome closed after verification.

### Learner review · 2026-12-29

- **Assessment** — 9/10 so far. Q1, Q2, Q3 and Q5 earned 2/2 each. The learner explained responsive design, distinguished Grid from Flexbox, identified the 767px and 768px layouts and correctly divided 900px into thirds. The two shares are 300px and 600px. The min-width condition includes the threshold itself.
- **Long title** — Q4 earned 1/2. The learner identified the overflow and the effect of `overflow-wrap: anywhere`. The saved page has the original title and wrapping rule. Clarify that rem depends on the root font size in a declaration such as padding, while px is a CSS length unit. The 16px conversion was specific to the tested settings.
- **Next action** — Stay on Day 005. Review a rem conversion, the learner’s independent grid CSS and their observations at 360px, 1280px and 200% zoom. After the demonstration, finalize Week 01 and add Day 005 to the Word guide.
