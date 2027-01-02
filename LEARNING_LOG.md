# Relay Desk · Learning log

**Daily revision notes** — [Open the Word guide](./Angular-Revision-Notes.docx). After each completed lesson, update this same document alongside the log. Use a numbered day heading, concise definitions, a Relay Desk example and a quick question with its answer. Preserve existing notes and edits. Check the layout in Word and record the last day covered here.

**Revision guide updated through Day 012** — Days 001–012 each have a dedicated page.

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

- **Assessment** — 9/10. Q1, Q2, Q3 and Q5 earned 2/2 each. The learner explained responsive design, distinguished Grid from Flexbox, identified the 767px and 768px layouts and correctly divided 900px into thirds. The two shares are 300px and 600px. The min-width condition includes the threshold itself.
- **Long title** — Q4 earned 1/2. The learner identified the overflow and the effect of `overflow-wrap: anywhere`. The saved page has the original title and wrapping rule. Clarify that rem depends on the root font size in a declaration such as padding, while px is a CSS length unit. The 16px conversion was specific to the tested settings.
- **Status** — Day 005 complete at the learner’s request. Added the Day 005 page to the Word guide and checked all five pages in Word.

## Week 01 review · Complete on 2026-12-29

- **Score** — 49/50 (98%). Days 001–004 earned 10/10 each and Day 005 earned 9/10.
- **Evidence** — The learner explained the DOM, repaired a skip link, diagnosed whitespace validation, calculated box widths and explained selector specificity and responsive layout. The mentor verified the queue at 360px, 1280px and 200% zoom.
- **For later practice** — The learner requested progression before submitting the final rem conversion, independent Grid rebuild and personal viewport observations. These remain unassessed. Review how changing the root font size affects rem-based padding.

## Day 006 · Values, variables and strings

- **Date and mode** — 2026-12-29 · Week 02, guided JavaScript practice
- **Goal** — Represent R-101 as data, trim the title and print a priority label (R1, R2, R7).
- **Prediction** — The learner correctly predicted that trim removes whitespace at the start and end while keeping the space between words.
- **Files and tools** — Created `web/d06.mjs`. Used the existing Node.js v22.19.0 (Jod LTS) and npm 11.12.1. The course lists Node 26.15.1 as its baseline. The installed runtime supports this standalone exercise. No installations or changes to the page were needed.
- **Repeat** — In PowerShell at `D:\Angular_workspace`, run `node --version`, `npm --version` and `node web/d06.mjs` on separate lines. The script prints once and exits. No server or browser required.

| Mentor check | Expected and observed |
| --- | --- |
| Original and final runs | R-101 · Printer offline · high |
| Boolean false | R-101 · Printer offline · normal |
| Extra spaces inside the title | All three internal spaces remained |
| Five spaces as the title | Empty title printed between separators. Trimming alone does not validate input. |
| Reassign the constant ID | Node exited with code 1 and reported `TypeError: Assignment to constant variable.` |

- **Initial evidence** — Syntax check and all six execution checks passed, including the expected failure. The initial file used high priority and the original ID.

### Learner review · 2026-12-29

- **Exercise A** — The learner set `high` to `false` in `web/d06.mjs`. The mentor ran the saved script and confirmed `R-101 · Printer offline · normal`.
- **Initial assessment** — 8/10. Full credit on Q1, Q2 and Q4. Q3 earned 1/2 for recognizing what trim returns. Q5 earned 1/2 for predicting Open.
- **Verification** — Node showed that `message.trim()` returned 11 characters while `message` retained 15. After reassignment, `message` contained 11 characters. The false branch printed Open.
- **Follow-up assessment** — 10/10 on the five questions. The learner explained why the unassigned return value leaves the original string unchanged and why a false condition selects the second expression. Node confirmed `Angular`, `ANGULAR` after reassignment and `Please login`.
- **Exercise B** — The learner reported `TypeError: Assignment to constant variable.` when reassigning the ID. The saved file reproduced the same error on `high = true` after `const high = false`. The mentor restored the single declaration `const high = true` and verified `R-101 · Printer offline · high`.
- **Exercise C** — The learner wrote `web/d06_excersize.mjs` with the correct ID, title cleanup, ternary and template literal. The first run printed high. The learner identified `false` as the required value and explained that it selects the branch after the colon. The mentor applied that one-line correction.
- **Verification** — Both priority branches passed in memory and the original R-101 example still worked. The saved file passed the syntax check. Running `node web/d06_excersize.mjs` printed exactly `R-105 · Monitor flickers · normal`.
- **Status** — Day 006 complete. Assessment 10/10 and all three exercises verified. Added the R-105 example to page 6 of the Word revision guide and verified that pages 1–5 were unchanged.
- **Next action** — Learner requested Day 007 on 2026-12-29.

## Day 007 · Functions, conditions and boundaries

- **Date and mode** — 2026-12-29 · Week 02, guided JavaScript practice
- **Goal** — Write a reusable ticket title check. Reject non-string input before calling trim and accept trimmed lengths from 5 through 80 inclusive (R1, R2, R7).
- **Prediction** — The learner predicted false, true, true. Correct for null and Paper. The middle input has five characters before trimming and only three afterward. Revisit why the order of trim and length matters.
- **Files and tools** — Created `web/d07.mjs` with `validTitle(value)` and a three-item map example. Used Node.js v22.19.0. The browser form and Day 006 files are unchanged.
- **Repeat** — In PowerShell at `D:\Angular_workspace`, run `node web/d07.mjs` followed by `node web/d07_exercise.mjs`. Each script prints its results and exits. No server or browser required.

| Mentor check | Expected and observed |
| --- | --- |
| Three-item example | `[ false, false, true ]`. The first return rejects null. The second return rejects the three-letter VPN title and accepts Paper. |
| Wrong types | null, undefined, a number, a Boolean and an array all returned false without calling trim. |
| Whitespace | Empty text and five spaces failed. Padded Paper jam passed. Internal spaces count. |
| Length limits | Four and 81 letters failed. Five and 80 passed. Surrounding spaces did not change the result for 4, 80 or 81 letters. |
| Previous examples | R-101 still printed high and R-105 still printed normal. |

- **Evidence** — Syntax check, 17 direct input cases, the mapped array and the saved program output all passed. No temporary test code was added to the file.

### Learner review · 2026-12-29

- **Initial assessment** — 9/10. Q1–4 earned full credit. The learner distinguished parameters from arguments, explained the early return, supplied counterexamples to the OR condition and correctly calculated 11 characters in Hello World. Q5 earned 1/2 for explaining map and predicting the error.
- **Callback check** — Node confirmed that calling `validTitle()` alone returns false. The missing argument becomes undefined and the type guard handles it. Both `inputs.map(validTitle())` and `inputs.map(false)` raised `TypeError: boolean false is not a function`.
- **Exercise A** — The learner added all four boundary tests to `web/d07.mjs`. Node confirmed that 4 and 81 letters fail while 5 and 80 pass. Both limits are inclusive.
- **Exercise B** — Ran `web/d07_exercise.mjs`. The five username results were false, false, true, true and false. The separate length example printed 11. All 15 mentor checks on validUsername passed, including both inclusive limits and whitespace cases.
- **Final checkpoint** — The learner correctly predicted `[2, 4, 6]` for `numbers.map(double)` and explained that `double(5)` evaluates to 10 before map runs. Node confirmed `TypeError: number 10 is not a function`. Full credit for Q5.
- **Status** — Day 007 complete. Final assessment 10/10 and both exercises verified. Added page 7 to the Word guide and verified that pages 1–6 remained unchanged.
- **Next action** — Learner requested Day 008 on 2026-12-29.

## Day 008 · Objects, arrays and immutable updates

- **Date and mode** — 2026-12-29 · Week 02, guided JavaScript practice
- **Goal** — Count unresolved tickets and create an updated queue where R-101 becomes active while its original status remains new (R1, R2, R7).
- **Prediction prompt** — With one new ticket and one resolved ticket, how many are unresolved before and after activating the new ticket?
- **Files and tools** — Created `web/d08.mjs` using Node.js v22.19.0. Ran the two-ticket version first, then saved the four course tickets in order with the two fields needed for this lesson. The browser page is unchanged.
- **Repeat** — In PowerShell at `D:\Angular_workspace`, run `node web/d08.mjs`. The script prints the count and comparison, then exits. No browser or server required.

| Mentor check | Expected and observed |
| --- | --- |
| Two records | 1 unresolved before and after. Printed `1` and `new active true`. The second ticket was R-103. |
| Four records | Printed `3` and `new active true`. R-101, R-102 and R-104 are unresolved. The second ticket is now R-102. |
| Object identity | The arrays differ. Only R-101 is a new object. R-102, R-103 and R-104 retain their original references. |
| Direct assignment in memory | Both views showed active for R-101. The count stayed 3, so the count alone could not detect the mutation. |
| Regression | Selecting by ID worked after reversing the order. A missing ID left all tickets unchanged. The saved program still preserved the original status. Both Day 007 programs ran successfully. |

- **Evidence** — 7 checks passed with two records and 17 with four, including status totals for both arrays. The experimental changes ran in memory only.

### Learner review · 2026-12-31

- **Initial assessment** — 8/10. Q2–4 earned full credit for const and mutation, array methods and reference equality. Q1 earned 1/2 for the definitions. Q5 earned 1/2 for the correct spread order.
- **Exercise A** — Ran `node web/d08_exercise.mjs`. The learner listed all IDs, selected R-101 and R-104, counted one resolved ticket and updated R-104 in a separate object. The original R-104 stayed new.
- **Exercise B** — The learner’s reduce counted 2 new, 1 active and 1 resolved. The script printed a total of 4. The mentor verified `totalLength === tickets.length` in memory.
- **Exercise C** — Both logged statuses were active. R-101 was shared by tickets, immutable and updated. Direct assignment also changed the R-101 visible in immutable. The earlier counts still described the queue before that change.
- **Verification** — 13 checks passed against the exercise, including the direct assignment behavior. The learner’s files were preserved.
- **Final assessment** — 10/10 on the five questions after follow-up. The learner identified `rows[2].status` and correctly predicted active for the copy and new for the original. Node confirmed both answers. To print the third status in a script, use `console.log(rows[2].status)`.
- **Practical feedback** — The learner explained why const allows a property edit. The mentor clarified why both arrays showed it. R-101 was shared, whereas R-104 was copied. In a temporary test, changing the original R-104 to resolved left its copy active. Revisit this distinction when working with arrays again.
- **Status** — Day 008 complete. Added the comparison to page 8 of the Word guide and verified pages 1–7 were unchanged. No code files edited.
- **Next action** — Learner requested Day 009 on 2026-12-31.

## Day 009 · DOM events and closure state

- **Date and mode** — 2026-12-31 · Week 02, guided browser practice
- **Goal** — Respond to form submissions, validate trimmed titles, remember the next ID between calls and append ticket headings without navigating away (R1, R2, R7).
- **Prediction prompt** — What IDs would two submissions receive if the counter were initialized inside the submit callback?
- **Files and tools** — Linked the deferred classic script `web/app.js` from `web/index.html`. The script owns the counter and appends a heading to each new card in the current DOM. Used Node.js v22.19.0 and Chrome 159.0.8154.113. No packages installed.
- **Repeat** — From `D:\Angular_workspace`, run `node --check web/app.js` for syntax. Open `file:///D:/Angular_workspace/web/index.html` in Chrome. Click Create for Paper jam and press Enter in Title for Cable missing. Compare the queue and address before and after Ctrl+R. Close the tab to finish. No server runs.

| Browser check | Expected and observed |
| --- | --- |
| Click and Enter | R-105 · Paper jam and R-106 · Cable missing appeared in order. Both submissions kept the current document and URL. The form reset after each success. |
| Validation | The browser blocked VPN. Five spaces and padded three- and four-letter titles stayed in the field without adding a card. No ID was consumed. The initial listener returned silently for trimmed lengths outside the range. |
| Literal text | The next valid entry became R-107. Its heading showed the literal text `<b>demo</b>` with no child HTML elements. |
| Boundaries and layout | Titles of 5 and 80 letters passed. The 80-letter title fit without horizontal overflow at 360px. |
| Refresh and keyboard | Reload restored R-101 and R-102. The skip link and Tab reached Title, and the next successful submission started at R-105 again. |

- **Evidence** — Syntax check and all 26 Chrome checks passed with no uncaught JavaScript errors. The temporary test browser closed. New tickets exist only in the open document.

### Learner review · 2027-01-01

- **Initial assessment** — 9/10. The learner correctly explained selectors, preventing default form navigation, click and Enter submission, closure state, and textContent. Node confirmed 10, 11, 12 for the closure. The original increment example printed 100, 101, 102, 102. Reading id alone leaves it unchanged.
- **Final checkpoint** — The learner correctly predicted 101, 101, 102 for ++id, id++, id starting at 100 and explained the difference between the returned and stored values. Full credit for Q5.
- **Practical work** — The learner added priority display and a visible error that prevented whitespace-only entries from consuming an ID. Chrome confirmed that the demo in the HTML was bold, while entering the same markup into Title produced literal text.
- **Issue and correction** — The error paragraph remained visible after a valid retry. The mentor cleared its text after validation, reused one FormData object, restored required and length constraints, linked the error to Title and removed the temporary bold demo.
- **Verification** — Syntax check and all 33 final Chrome checks passed. A valid retry created R-105 with high priority and cleared the error. Enter created R-106 with normal priority. Reload restored the original tickets and reset the counter.
- **Status** — Day 009 complete. Final assessment 10/10. Added page 9 to the Word guide and verified pages 1–8 were unchanged.
- **Next action** — Learner requested Day 010 on 2027-01-01.

## Day 010 · Promises, async functions and recovery

- **Date and mode** — 2027-01-01 · Guided practice · Week 02 · R1, R2, R7
- **Goal** — Simulate a 400 ms ticket save. Show progress, preserve a failed draft, assign an ID only on success and unlock the form after either outcome.
- **Prediction prompt** — Which ID should Paper jam receive after Fail me? The learner correctly identified R-105 in Q5. The code runs next++ in appendCard after a successful save.
- **Files and tools** — Updated `web/index.html` and `web/app.js`. Added `.gitignore` for local dependencies, generated output and environment files. Node.js v22.19.0, Git 2.50.0.windows.1 and Chrome 159.0.8154.113. The workspace already had a Git repository. No initialization or commit needed.
- **Run again** — From `D:\Angular_workspace`, run `node --check web/app.js`, `git --version` and `git status --short`. Open `file:///D:/Angular_workspace/web/index.html` in Chrome. No server required.

| Check | Expected and observed in Chrome |
| --- | --- |
| Submit Fail me with high priority | Saving… appeared, the controls locked and the two original cards stayed visible. Retry save appeared and the form unlocked with both values preserved. |
| Change the title to Paper jam and press Enter | One R-105 card with high priority appeared after the delay, with no navigation. The status read R-105 saved. The form reset and unlocked. |
| Regression checks | Rapid clicks and repeated Enter added one ticket per save. Whitespace failed validation. Literal markup stayed text. An 80-character title fit at 360px. Skip link and keyboard navigation worked. |
| Reload | Only R-101 and R-102 remained. A new failure and retry produced R-105 again. |

- **Verification** — Syntax and 35 browser checks passed without uncaught errors. The test browser closed. Git showed two modified web files and a new ignore file.
- **Initial failure** — Two immediate `requestSubmit()` calls reproduced a duplicate R-106 with null priority. The second FormData read omitted the disabled select.

### Learner review · 2027-01-01

- **Assessment** — 10/10. The learner explained the three Promise states, async functions, await, recovery with finally, output order, ticket IDs and why a reload loses DOM changes. A Promise can also remain pending indefinitely.
- **Execution order** — Ran the learner’s `node web/d08_exercise.mjs` example. The last four lines were C, A, D, B. Even with an already fulfilled Promise, await schedules the remaining work as a microtask, so D appears before B.
- **Independent exercise** — The learner added an early return when button.disabled is true, immediately after preventDefault() and before FormData in `web/app.js`. The syntax check passed.
- **Week 02 demonstration** — All 33 new Chrome checks passed against the saved code. The mentor sent two immediate requests for each of Fail me, Paper jam, Fail me and Printer offline. Both failures preserved the draft and unlocked the form. The queue gained only R-105 and R-106, both high priority, without navigation. Reload restored the original two cards. No uncaught errors. The test browser closed.
- **Status** — Day 010 complete. Word page 10 added and checked in Word. Pages 1–9 rendered identically to the original. Week 02 daily assessment total 50/50.

### Week 02 recall · 2027-01-02

- **Rebuilt from memory** — The learner chose the correct Boolean properties for all three controls in `setSaving(saving)`. The priority line had one typo, `form.elemnts` instead of `form.elements`.
- **Verification** — A Node test with simulated form controls reproduced a TypeError at `namedItem` after the button and title had locked. Correcting the spelling made all three controls follow false, true and false in sequence. The corrected function matched the saved `web/app.js`, which also passed the syntax check.
- **Status** — Week 02 complete. Recall checkpoint passed with a spelling correction. Daily assessment total 50/50. Learner requested Day 011 on 2027-01-02.

## Day 011 · Compiler, inference and annotations

- **Date and mode** — 2027-01-02 · Guided practice · Week 03 · R1, R2, R3
- **Goal** — Format a Relay Desk label in an isolated TypeScript project. Annotate the ID and title, infer the result, then compare the source with the JavaScript that Node runs.
- **Prediction prompt** — Predict the text and return type of `label(101, ' Printer offline ')`. The guided check confirmed the formatted label and a string result.
- **Setup** — Created `ts-lab/package.json`, `package-lock.json`, `tsconfig.json` and `d11.ts`. Installed TypeScript 7.1.2 as an exact local development dependency after the sandbox could not resolve the npm registry. Node v22.19.0, npm 11.12.1 and PowerShell 7.6.9. The existing ignore rules exclude node_modules and dist. The web application is unchanged.
- **Repeat** — In `D:\Angular_workspace\ts-lab`, run `npx.cmd tsc -p tsconfig.json && node dist/d11.js` in PowerShell 7. The commands exit automatically. No browser or server is needed.

| Check | Expected and observed |
| --- | --- |
| Valid call | Node printed `R-101 · Printer offline`. The generated JavaScript retained trim() and removed both parameter annotations. |
| Inference | An exported copy in a temporary folder produced the declaration `label(id: number, title: string): string`. The source omits a return annotation. |
| Type errors | In the temporary copy, a quoted ID triggered TS2345 and a misspelled string method triggered TS2339. The earlier JavaScript stayed unchanged after the ID error. No stale output was executed. |
| Regression | After correction the first label and `R-102 · VPN drops` printed exactly as expected. All nine checks passed. |

- **Day 010 follow-up** — With the course configuration, HTMLFormElement allows arbitrary named fields, so the compiler accepted `form.elemnts`. A separate test with `--noPropertyAccessFromIndexSignature` flagged it as TS4111. The course settings are unchanged.

### Learner review · 2027-01-02

- **Practical exercise** — The learner reported the TS2345 message for the quoted ID and observed the old JavaScript file. The saved call used 101 again. The mentor recompiled it successfully and Node printed `R-101 · Printer offline`.
- **Initial assessment** — 9/10. Q1, Q3 and Q4 earned 2/2 each. The learner explained static checks and type erasure, distinguished compilation from execution and predicted boolean, false and true. Q2 and Q5 earned 1.5/2 each. The inferred type is number, which includes decimals. The command after && runs only on success.
- **Verification** — A temporary copy accepted 101.5 as an ID and allowed fractions for both annotated and inferred number variables. The validation example produced false and true. A quoted ID triggered TS2345 and assigning 'Hello' to a number triggered TS2322. The compiler exited with code 1, left the previous output unchanged and the shell skipped the Node command. The learner's TypeScript source was unchanged.
- **Revision guide** — Added the Day 011 page and checked it in Word. Pages 1–10 rendered identically to the previous guide.
- **Follow-up** — 9.5/10. Full credit for Q5. The learner explained that && runs Node only if compilation succeeds. They identified the quoted assignment as the failure but still described cost as integer-only. Q2 remains at 1.5/2.
- **Targeted check** — In a temporary project with the same settings, assigning 12.5 to cost compiled and printed `12.5 number false` for the value, typeof and Number.isInteger. Assigning '12.5' then produced TS2322 on line 3. The compiler exited with code 1, Node was skipped and the earlier output stayed unchanged.
- **Final checkpoint** — The learner correctly identified the inferred type of salary as `number`, accepted both 50000.75 and -100, rejected '50000' and confirmed that TypeScript has no separate integer primitive. Full credit for Q2.
- **Verification** — With the lab configuration, the compiler accepted both numeric assignments and reported TS2322 only for the string assignment. The original Day 011 program compiled and printed `R-101 · Printer offline`. The Word guide already covers number inference and whole-number checks on page 11.
- **Status** — Day 011 complete. Final assessment 10/10 after review. Practical exercise passed.
- **Next action** — Learner requested Day 012 on 2027-01-02.

## Day 012 · Interfaces, optional fields and null

- **Date and mode** — 2027-01-02 · Guided practice · Week 03 · R1, R2, R3
- **Goal** — Describe a ticket row with a required read-only ID and an optional owner. Safely display the name or a fallback. Distinguish the TypeScript check from JavaScript runtime behavior.
- **Prediction** — The learner correctly predicted an empty string when the owner exists and the name is empty. Ask why the nullish fallback preserves this value.
- **Files and setup** — Created `ts-lab/d12.ts`. TypeScript 7.1.2 generated `ts-lab/dist/d12.js` using the existing strict settings. Node v22.19.0. No new dependencies or changes to the browser app.
- **Repeat** — From `D:\Angular_workspace\ts-lab` in PowerShell 7, run `npx.cmd tsc -p tsconfig.json && node dist/d12.js`. The program exits automatically. No server is required.

| Case | Expected and observed |
| --- | --- |
| Missing and named owners | The first line printed `Unassigned Mira`. |
| Explicit null | The second line printed `Unassigned`. |
| Empty name | The final line printed `""`. JSON.stringify makes the empty string visible. |
| Compiled JavaScript | The interface and annotations disappeared. Optional chaining and the nullish fallback remained. |
| Property changes | In a temporary copy the compiler accepted an owner assignment and rejected an ID change with TS2540. A separate plain JavaScript object allowed the same ID change. |
| Additional checks | Explicit undefined failed with TS2375 under exactOptionalPropertyTypes. Missing id or missing owner name failed with TS2741. Unsafe direct access failed with TS18049. |

- **Verification** — All 12 checks passed, including the Day 011 regression and unchanged output after failed compilations. The saved source has no intentional type errors.

### Learner review · 2027-01-02

- **Practical exercise passed** — The learner reported TS2540, explained why the shell skipped Node after compilation failed and observed R-999 in JavaScript. They correctly explained that const protects the variable binding while object properties can still change.
- **Initial assessment** — 9.5/10. Full credit for Q1, Q2, Q3 and Q5. For Q4 the learner correctly explained both fallback rules and predicted the final four values. The first two outputs were reversed. Node confirmed `["Default", "", 100, 0, true, false]`.
- **Code review** — The learner added the Product example to `ts-lab/d12.ts` and commented out the read-only assignment. The saved lab compiled and printed the original three lines followed by 0. In a temporary copy, restoring the assignment produced TS2540. The employee example printed No manager. Removing optional chaining produced TS18048 before execution.
- **Revision guide** — Added page 12 with the Relay Desk example, definitions and an empty-string comparison. Verified in Word that pages 1–11 rendered unchanged.
- **Follow-up** — The learner accurately described both rules again but reversed the outputs for nickname. Node confirmed that `nickname ?? 'Guest'` preserves the empty string and `nickname || 'Guest'` yields Guest. Score remains 9.5/10.
- **Final checkpoint** — The learner correctly predicted that `username ?? 'Anonymous'` preserves the empty string and explained that only null or undefined triggers the fallback. Node confirmed the result. Full credit for Q4.
- **Status** — Day 012 complete. Final assessment 10/10 after review. Practical exercise passed. The Word guide covers the distinction on page 12.
- **Next action** — Wait for the learner to request Day 013.
