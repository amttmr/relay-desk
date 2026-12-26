# Relay Desk · Angular, TypeScript and Bootstrap from scratch

**24 weeks · 120 hands-on lessons · 5 sessions per week · 90–120 minutes per session · 180–240 hours**  
Edition of 26 December 2026. Includes 16 additional workshops outside the core schedule. No programming experience required. The pace is a planning estimate. Split larger labs across days, especially setup, accessibility checks and the capstone. Leave two days a week for rest, catch-up or independent practice.

**Your first visible result** is a page showing one broken printer. Your final demonstration opens the same support ticket in two tabs, resolves a conflicting edit without losing work, and explains what happened from the click to the server and back. Along the way you will write JavaScript and strict TypeScript, build a responsive Angular app with Bootstrap, test the business rules, and defend both its high-level and low-level designs.

[Start here](#start-here) · [Codex handoff](#codex-handoff) · [Setup](#setup) · [Requirements](#requirements) · [HLD](#high-level-design) · [LLD](#low-level-design) · [Weekly roadmap](#weekly-roadmap) · [Daily lessons](#daily-lessons) · [Extra practice](#extra-practice) · [Assessment](#assessment) · [Reference API](#reference-api)

## Start here

1. Make an empty folder called `relay-course`. Copy **only this file**, `ANGULAR-MASTERY.md`, into it. Open that folder in Codex. The course needs no previous chat or other file. The companion HTML and ZIP are optional.
2. Paste the prompt below. Begin with Day 001 even if tools are missing. It needs only a text editor and a browser. Day 006 introduces the terminal. Day 026 is your first Angular application.
3. For each lesson predict the result, read the explanation, build with Codex, run it, change one input yourself and explain what happened. Keep `LEARNING_LOG.md` in the same folder. An HTML checkmark is a personal reminder. Your evidence belongs in the log.
4. Every fifth lesson includes a weekly demonstration. Rebuild one small part without consulting the answer. If you cannot explain a line, ask for a two-line example and try again. Advancement depends on your evidence and explanation.

### First message to Codex

```text
Read Start here and Codex handoff in ANGULAR-MASTERY.md. I am a beginner.
Use LEARNING_LOG.md if it exists. Otherwise start at Day 001.
Read just that lesson, its week, setup and relevant parts of Requirements, HLD and LLD.
First explain the feature, the new terms and what I should see.
Then help me generate the complete working files in this workspace in small steps.
Explain the code and trace one example. Run each command you can and tell me
where to look, expected versus actual results and how to repeat the check.
Give me one change to make myself. Save evidence and stop at this lesson.
```

### Your first five minutes

Create `web/index.html` using the complete Day 001 block. An **editor** changes the saved file. A **browser** reads the file and turns its tags into a visible page. Open the file in the browser. The browser tab should read “Relay Desk”. The page should contain the same heading, a smaller “R-101 · Printer offline” heading and “Status: New”. Change **only** the smaller heading in the file, save it and refresh. The tab stays the same because its text lives in a different element. This is your first edit → run → observe cycle.

### How to read a lesson

- **Topic and feature** explain the purpose before the syntax. **Build** gives the destination and code to study. Day 001 gives a complete document. Day 026 gives a complete component for the generated app. Days 011–020 give standalone programs with a module split on Day 015. The reference API includes full files. Other code blocks are focused excerpts, often from a class, template or test. Codex supplies the surrounding code as part of the lesson. Never overwrite an existing file with a fragment.
- **Run** gives commands and a manual interaction. Use a fresh terminal starting in the course root for each separate shell block. In a block, `cd desk` changes the folder for the commands that follow. Lines are executed in order. Make the requested file and setup changes before the relevant command. For an installer, run the install step first, make the described edits, then run the build or test. Do not type a URL or HTML into the terminal.
- **Expect** is a prediction under a clean fixture unless a lesson says otherwise. **Your turn** is the change or failure drill. Undo temporary breakages, run the check again, then describe the cause. If the guide mentions a command for a file or test being introduced, creating that file is part of Build.
- **Time split** · 10 minutes for recall, 15 for a small example, 40–60 for guided coding, 15–20 for execution and debugging and 10–15 to teach it back. Use the weekly demo in place of a longer build when helpful.

### Vocabulary you can look up as you go

| Word | Meaning in this project |
| --- | --- |
| HTML, CSS, DOM | HTML describes the page, CSS styles it, and the DOM is the tree of elements that the browser creates and updates. |
| JavaScript, TypeScript, compiler | JavaScript runs the behavior. TypeScript adds information about what values are allowed. The compiler checks that information and produces JavaScript. |
| Primitive, object, array | A single value such as a string, a record with named fields such as one ticket, or an ordered list such as the queue. |
| Function, parameter, return | A named or anonymous operation, the input it receives, and the value it gives back. A callback is a function passed to another operation to run later or when needed. |
| Module, dependency, import | A file can expose code using export. Another file imports what it needs. That connection makes the first piece a dependency. |
| Bootstrap, SCSS, responsive | Bootstrap supplies reusable styles and layout classes. SCSS adds features such as build-time variables to CSS. Responsive layouts adapt to the available space. |
| Angular, component, template | Angular connects application logic and the view. A component joins a TypeScript class to the template that describes its UI. |
| State, signal, computed | State is what is currently true. A signal lets Angular track reads and changes. A computed value derives an answer such as the number of new tickets. |
| DI, service, provider | Dependency injection gives a class the collaborators it needs. A service holds shared behavior or data. A provider tells Angular where an instance comes from. |
| RxJS, observable, subscription | RxJS works with values over time. An observable describes a stream. A subscription connects a consumer to that stream and can be released. |
| Broadcast, event, snapshot | A broadcast delivers a notification to multiple listeners. An event says something happened. A snapshot describes the data as of one moment. |
| Router, route, URL | The router connects a browser address to a page. A route is one matching rule. The URL is the address you can share and reload. |
| API, HTTP, JSON, DTO | An API defines how programs communicate. HTTP carries requests and replies. JSON is a text format. A data transfer object defines the values crossing that boundary. |
| SSE, ETag, idempotency | A stream of server-sent notifications, a server-provided version label, and a guarantee that repeating the same intent has the same intended effect. |
| Fixture, mock, assertion | Known starting data, a controlled substitute for a dependency, and a check that fails when behavior differs from the prediction. |
| HLD, LLD | High-level design shows systems and connections. Low-level design describes types, methods, state transitions, data shapes and failure handling. |
| CSR, SSR, hydration, PWA | The browser can render the page, or the server can send initial HTML. Hydration connects that HTML to client behavior. A progressive web app can add installation and offline features. |
| CI, build, deployment | Continuous integration runs checks on changes. A build makes deliverable files. Deployment makes a chosen build available to users, locally for this course. |


## Codex handoff

You are the learner's pair programmer and teacher. These instructions apply when the learner asks to follow this course. Respect repository guidance and the learner's current scope.

1. **Resume accurately.** Read the log and inspect the actual working tree before editing. Search for the exact heading prefix `### Day 001` with the chosen three-digit number. Read until the next day heading. Use its week number, referenced setup and requirement IDs to select context. For a large file, use the editor’s find function or `rg -n '^### Day 042 ' ANGULAR-MASTERY.md`. Preserve unrelated work. Do not generate all future lessons in advance.
2. **Teach before coding.** State today's user story, its observable acceptance check and the prerequisite it builds on. Explain each new term and the smallest syntax involved. Ask for a prediction. If a prerequisite is missing, teach that small gap first. Default to guided mode, switch to hints-only or review-only when requested.
3. **Generate complete code incrementally.** Name every file relative to the root. Explain whether you are creating, replacing or appending. Supply imports, exports, providers, helpers, standalone component metadata, forms, fixtures, tests, package changes and supporting configuration. Turn excerpts into working files. Follow the project’s installed APIs and generated paths. Never invent a missing command or claim an excerpt runs by itself. Show the learner how to type the key lines.
4. **Explain the implementation.** Walk through the changed lines, what each function receives and returns, which file owns state, and why the chosen API fits. Trace one concrete value such as R-101 from a click to the rendered output. For a design activity, create the named diagram or decision record and walk through one failure using actual data.
5. **Run and observe.** Check versions once per tool introduction. Run the commands, a successful case, the named edge case and a regression check. State the working directory, running processes, URL, screen action, expected output, actual output and how to stop. Verify meaningful test assertions and a nonzero count. Distinguish checked behavior from an unobserved manual step. Record blocked checks as pending. Keep real credentials, external deployment and personal data outside this lab.
6. **Review one change.** Let the learner make the independent variation, ask one “why” question and wait for their explanation. Offer a hint before a solution. With permission to continue several days, still separate daily checkpoints. Finish with the next exact action. For a fresh handoff use the log below. Never mark learner understanding on their behalf.

### Resume and debug prompts

- **Continue** · “Read ANGULAR-MASTERY.md and LEARNING_LOG.md. Recheck the last result, ask me a recall question and start the first incomplete lesson.”
- **Debug** · “Here are my lesson number, command, first error and expected result. Explain two likely causes. Reproduce with one small check, show the smallest fix and rerun the original check.”
- **Challenge** · “Use today's acceptance criteria to write a failing test. Give hints one by one. Keep the implementation for after my attempt.”
- **Design review** · “Trace a stale write through the HLD and LLD. Ask me where each guarantee lives. Challenge one assumption using the workload numbers and score my evidence.”

### Portable log template

```text
Day / date / learner / mode
Goal and requirement IDs
Prediction and definition in my own words
Files and exact versions changed
Command, folder, URL or steps
Expected | observed | evidence path or test count
Failure | cause | correction | rerun
One thing I can now do unaided
Open questions and pending manual checks
Status [planned / building / verified / explained]
Next lesson, next action and first command
```

## Setup

### Stable baseline and refresh procedure

Version snapshot checked 26 December 2026. Keep separate dependency locks in `ts-lab`, `web` and `desk`. Choose the newest stable versions that satisfy the Angular compatibility table at the time of starting. The numbered examples target the following baseline. Recheck before upgrading later. Links provide the evidence and the refresh path.

| Technology | Course choice and reason |
| --- | --- |
| Angular | [Core 22.3.4](https://github.com/angular/angular/releases/tag/v22.3.4) and [CLI 22.3.2](https://github.com/angular/angular-cli/releases/tag/v22.3.2). Use the generated standalone setup. Angular 22 uses [OnPush by default](https://angular.dev/guide/components/advanced-configuration) and [zoneless rendering](https://angular.dev/guide/zoneless). |
| TypeScript | [7.1.2](https://github.com/microsoft/TypeScript/releases/tag/v7.1.2) for standalone learning. Angular 22 requires **>=6.0.0 and <6.1.0** per the [compatibility table](https://angular.dev/reference/versions). Let the CLI resolve the latest supported 6.0.x patch in desk. Keep the two compilers separate. |
| Node and npm | [Node 26.15.1 LTS](https://nodejs.org/en/download) with the npm it supplies. Angular 22 also supports the compatible 22 and 24 lines specified in the matrix. Use one supported Node release across the course. |
| Styling | [Bootstrap 5.3.9](https://getbootstrap.com/docs/5.3/getting-started/introduction/) is the stable line used here. The [Bootstrap 6 preview](https://getbootstrap.com/) was alpha at this check. Install CSS locally. [Bootstrap’s JS integration guidance](https://getbootstrap.com/docs/5.3/getting-started/javascript/) informs the isolated plugin lab. |
| Reactive tools | [RxJS 7.8.2](https://github.com/ReactiveX/rxjs/tree/7.8.2) is a compatible reference. Retain the current stable 7.x satisfying ^7.4.0 in the generated app. [Signals](https://angular.dev/guide/signals), [Signal Forms](https://angular.dev/api/forms/signals/form), [resource](https://angular.dev/api/core/resource), [httpResource](https://angular.dev/api/common/http/httpResource) and [rxResource](https://angular.dev/api/core/rxjs-interop/rxResource) use Angular 22 APIs. |
| Tests and add-ons | Use the CLI’s [Vitest and jsdom setup](https://angular.dev/guide/testing). Resolve the current compatible [Playwright](https://playwright.dev/docs/intro) when introduced. Match localize, SSR, PWA and CDK to the installed Angular major and peer requirements. Record exact versions and locks. |

If using this file at a later date, run the following checks in a connected terminal. Compare the release notes, compatibility table, Node LTS and package peer ranges. If a new stable major changes an API, ask Codex to record a migration note and adapt the lesson and tests. Preserve a reproducible baseline for the current group. Avoid prerelease tags, forced peers and global compiler overrides.

```bash
node --version
npm --version
npm view @angular/core dist-tags.latest
npm view @angular/cli dist-tags.latest
npm view @angular/compiler-cli@22 peerDependencies
npm view typescript dist-tags.latest
npm view bootstrap dist-tags.latest
npm view rxjs dist-tags.latest
```

### Tools in order of first use

- Day 001 uses an editor and a current browser. Open Developer Tools by right-clicking an element and selecting Inspect. **Elements** shows the current page tree, **Console** shows messages, **Network** shows requests, **Application** shows storage and workers. Save files as plain text with the exact extension.
- Day 006 needs [Node](https://nodejs.org/en/download). Choose the LTS installer for the computer, restart the terminal and check the first two commands above. Node runs JavaScript outside a browser. npm installs packages. npx invokes a project's tool. A package manifest lists dependencies. A lock file records the resolved tree.
- Day 010 needs [Git](https://git-scm.com/downloads). `git status` lists changes. Only in a new course folder outside an existing repository, run `git init` once. Ignore `node_modules/`, `dist/`, `.angular/`, `coverage/`, `playwright-report/`, `test-results/` and private environment files. Review `git diff` and untracked files before saving a local checkpoint. No remote is required.
- Examples use bash or zsh. On Windows use WSL or ask Codex for PowerShell equivalents, including `curl.exe`. `pwd` prints your current folder and `ls` lists its contents. A server command waits for requests. Leave its terminal open and use a separate terminal for tests. Ctrl+C stops it. Use the printed URL when the default port is occupied.

### Setup for Day 011 · standalone TypeScript

From the course root run this once. If the folder exists, inspect it first. npm init creates package.json. The project-local compiler is a development dependency.

```bash
mkdir ts-lab
cd ts-lab
npm init -y
npm pkg set type=module
npm install --save-dev --save-exact typescript@7.1.2
npx tsc --version
```

Create `ts-lab/tsconfig.json` with this content. Each day is a separate module. Strict mode flags unsafe assumptions. The index option makes array lookup potentially undefined. The optional-property option distinguishes omission from an explicit undefined. The compiler emits only after a successful project check. Use the course examples or working files before invoking the compiler.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": ".",
    "outDir": "dist",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noEmitOnError": true,
    "moduleDetection": "force",
    "lib": ["ES2022", "DOM"]
  },
  "include": ["*.ts"]
}
```

### Setup for Day 026 · one Angular workspace

Run once at root **outside ts-lab**. Accept ordinary CLI defaults. Skip cloud integrations. The initial app is client-rendered. Add a separate SSR experiment later.

```bash
npx --yes @angular/cli@22.3.2 new desk --routing --style=scss --strict --standalone --ssr=false --skip-git --package-manager=npm --defaults
cd desk
npx ng version
npm ls @angular/core @angular/cli typescript rxjs
```

The [CLI](https://angular.dev/cli/new) uses concise filenames. Follow the generated exports if they differ. Preserve `src/main.ts`, `app.config.ts` and the route configuration. When changing a starter template also change the assertion that looks for the starter greeting. To add a component by CLI from `desk` use `npx ng generate component queue/ticket-card --standalone`, then inspect the paths before adding imports. For a handwritten component, import the class in TypeScript and, when used in a template, add it to the consuming component’s `imports`.

**Day 027** · Install Bootstrap in desk using the lesson command. In `desk/angular.json` find the application's build options. Change its styles entry to the fragment below. Preserve other options and restart the dev server. Keep interactive widgets Angular-owned unless an isolated lab explicitly introduces a plugin.

```json
"styles": ["node_modules/bootstrap/dist/css/bootstrap.min.css", "src/styles.scss"]
```

**Day 071 onward** · Create `desk/proxy.json`. The Angular development server [uses a glob for nested API paths](https://angular.dev/tools/cli/serve). For root-relative calls, run the API in terminal A and the proxied app in B. The production host must implement routing separately.

```json
{ "/api/**": { "target": "http://127.0.0.1:4300" } }
```

```bash
# Terminal A, course root
node api/api.mjs
```

```bash
# Terminal B, course root
cd desk
npx ng serve --proxy-config proxy.json
```

Visit `http://localhost:4200/tickets`. Use a third terminal for tests. For an SSE check, `curl -N http://127.0.0.1:4300/api/events` keeps a connection open. Stop it with Ctrl+C. Reset the sample service by stopping and restarting it, then reload both tabs. Restarting loses all simulated edits. For Days 106–109 isolate the rendering experiments in separate copies made from a verified checkpoint, excluding dependencies and build output. Keep the normal app available for later lessons.

### A small debugging map

| Symptom | First check | Recovery and proof |
| --- | --- | --- |
| Browser shows raw tags | File name and encoding | Save plain text as index.html, reopen and inspect the h1. |
| Command unavailable or package missing | Folder, package.json, Node and npm versions | Reopen the terminal after installation. Use the correct folder and its lock. Run npm ci only in a prepared project with its lock. |
| npm peer or certificate error | First failing package or certificate chain | Check the version table and approved network trust settings. Fix trust or use the approved registry. Keep TLS verification enabled. |
| Template says unknown binding | Spelling and owning component | Import the correct standalone directive or forms module. Rebuild with strictTemplates. |
| Test passes with zero useful checks | File pattern and assertion | Introduce one deliberate mismatch, verify it fails, undo it and rerun. |
| No update on screen | Is the signal read, did the reference change, are services shared? | Inspect the component tree, compare object identity and remove unintended providers. |
| Double requests | Network initiator and subscription count | Retain a single stream owner. Verify request count in a test. |
| HTML returned to an API call | Network URL, proxy glob, API listener | Request the API port directly and through the proxy. Both must return JSON. |
| Missing live update | Origin, inactive tab, open SSE, version and cleanup | Compare two tabs and two profiles. Request a snapshot after reconnect. |
| Old code after rebuild | Worker registration, HTTP cache and build id | In the disposable lab profile unregister the worker, reload and verify the intended release. |

## Requirements

### The product

A small office loses requests in chat. **Relay Desk** gives the team one queue for support tickets. A colleague reports a printer problem, an agent takes ownership, records the fix and reopens it if the problem returns. A lead monitors workload. Another open screen should catch up after a saved change. All actors and data are simulated locally. The core product deliberately keeps a single shared queue, one API process and an in-memory data set. There is no permanent delete, file upload, real sign-in, outbound notification or production deployment.

### People and permissions

| Capability | Tess · viewer | Mira · agent | Leo · lead |
| --- | --- | --- | --- |
| Read shared queue and detail | Yes | Yes | Yes |
| Create, edit a new ticket, take a new ticket | No | Yes | Yes |
| Edit an active ticket or resolve it | No | Own only | Any |
| Reopen a resolved ticket | No | Own only | Any |
| Edit a resolved ticket without reopening | No | No | No |
| Open aggregate reports | No | No | Yes |

The default actor is Mira. A visible lab persona control changes `X-Demo-User` between the three names. An unknown value returns 401. An absent header selects Mira on the local simulator. A production design must reject missing identity, verify a session on the server, scope every read and stream, and enforce permissions there. Browser controls and [Angular guards](https://angular.dev/guide/routing/route-guards) are usability measures. Follow [Angular security guidance](https://angular.dev/best-practices/security) when binding external data and designing XSRF defenses.

### Common fixtures

All start at version 1 on 2026-01-05 UTC, with an empty tag list. New tickets start at R-105. The queue uses insertion order throughout. “New” is a state. “Unresolved” means new plus active.

| ID | Title | Priority | State | Owner | Time | Resolution |
| --- | --- | --- | --- | --- | --- | --- |
| R-101 | Printer offline | high | new | none | 09:00 | none |
| R-102 | VPN disconnects | normal | active | Mira | 09:05 | none |
| R-103 | Monitor flickers | normal | resolved | Leo | 09:10 | Replaced cable |
| R-104 | Wi-Fi drops | high | new | none | 09:15 | none |

### Acceptance scenarios

| ID | User action and required result | Edge case and proof |
| --- | --- | --- |
| R1 | Open /tickets. Four items, two new, one active and one resolved. Search vpn and see R-102. | zz shows an empty state. Counts still describe the full authorized queue. Back restores the query. |
| R2 | Create Paper jam with normal priority. After confirmation show R-105, New, no owner, v1 and navigate to its detail. | Whitespace, 4 or 81 trimmed units and duplicate tags are rejected. A lost response retried with the same key creates one row. |
| R3 | Mira takes R-101. It becomes active, owned by Mira at v2. Resolve with Fixed cable for v3. Reopen for v4. | Reject an empty resolution, repeated Take and changes by a viewer. Reopening keeps owner and clears the note. |
| R4 | Edit title, tags or priority and save once. Cancel returns with no change. Confirm before discarding a dirty route. | Two actors edit v1. One saves. The other sees a warning or 412, retains their draft and can choose discard or explicit merge. |
| R5 | Open a direct detail URL with a filter, then return to results. Lead sees /reports/summary and global counts. | Missing ids go to a recovery page. A direct reports request by an agent is forbidden. |
| R6 | The header and list agree after one command. A single local toast appears. Another tab or browser catches up from an authoritative read. | A late subscriber gets no stale toast. Duplicate or older hints cause no regression. A missed event is repaired on reconnect. |
| R7 | Handle idle, pending, empty, error, offline, stale and success separately. Show Retry when appropriate. | A late search response cannot replace a newer one. A failed save retains the draft in the live tab. |
| R8 | Complete the flow with keyboard, labels, visible focus, readable themes, responsive layout and two translated variants. | Verify error association, focus return, 320 px, 200% zoom, reduced motion and a long translation. |
| R9 | Deliver repeatable tests, an accessible production build, a deep link and a local release switch. | Show a failed test or budget blocking the next step. Roll back without a broken lazy route. |
| R10 | Explain the data flow, estimate traffic and demonstrate one winning concurrent update. | Explain how a failed event delivery, a second API instance or an old browser changes the design. |

### Quality targets for the lab

Use these as learning targets, measured under documented conditions. They are design choices, not measured guarantees.

- With the local API running, 20 warm searches over the fixture should have a p95 under 750 ms from final keypress to the rendered list, including the 250 ms debounce. A second connected tab should reflect a confirmed update within 2 seconds on the same computer. Record actual timings and investigate misses.
- Across a 20-item page, keyboard focus remains associated with the same surviving id after refresh. The user can reach all actions at 320 CSS pixels. Test a real browser and a manual keyboard pass alongside automation. A scan alone does not establish accessibility conformance. Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as the review reference.
- Zero duplicate creates for one retained actor/key pair in the lifetime of the reference process. Two valid writers with the same base version yield at most one committed change. A rejected mutation changes no version, count or revision.
- Keep personal data out of the lab. Production design excludes private responses from shared caches and clears stale identity data. Keep public help useful when connectivity is poor. State the observable limits of offline and restart recovery.

## High-level design

The HLD answers **which systems exist, what crosses their boundaries and where the truth lives**. Follow a single read from top to bottom.

```text
Browser A                                       Browser B
┌─────────────────────────────────────┐         ┌─────────────────────────┐
│ Angular router + Bootstrap views    │         │ Same app, separate state│
│ Queue • editor • detail • reports   │         │ Subscribe, then refresh │
│         ↕ inputs, outputs, signals   │         └───────────┬─────────────┘
│ Facade → commands • state • notices │←── tab hints ──────→│
│         ↕ HttpClient     ↑ SSE       │                     │
└────────┬────────────────┬───────────┘                     │
         └───────┬────────┴─────────────────────────────────┘
                 │ Same-origin /api/**   JSON, ETag, text/event-stream
         ┌───────▼───────────────────────────────────┐
         │ Dev proxy or local static host             │
         │ Node API · actor + validation + transition │
         │ Rows + idempotency snapshots + revision   │
         │ Confirmed changes → live hint to clients  │
         └───────────────────────────────────────────┘
```

**Read path.** The URL supplies the query. A page facade normalizes parameters and requests a page. The adapter validates unknown JSON. A signal store applies accepted versions and server counts. Computed selectors feed the list. A request failure changes display state without pretending the server returned no tickets.

**Write path.** A card or form emits intent. The facade checks the latest permitted action and sends one command. The server verifies permission, validates data, compares the base version, replaces the row, advances the collection revision and sends a hint. The HTTP response and live hint may arrive in either order. Acknowledgment affects the sender’s toast. Snapshots reconcile lists, counts and other tabs.

**Why this shape.** A single deployable UI and one server keep the first lab understandable. RxJS handles streams, timing and cancellation. Signals expose current state to templates. Bootstrap handles responsive presentation. Server-rendering and offline support are separate experiments to isolate their operational cost.

**Scale exercise.** Assume 200 connected browsers and three page reads per user per minute, or ten reads per second on average. Twenty changes in a burst could trigger 4,000 extra reads. Coalesce per observer, back off failed reads with jitter and refetch after reconnect. An active SSE connection consumes resources even while idle. Measure before choosing more infrastructure.

```text
Optional scaled deployment for the design review

 Browser  →  static host / CDN for hashed public assets
          →  reverse proxy  →  API A or API B  →  transactional database
                 ↑                     writes row + outbox together
          event fan-out  ←  durable relay  ←  committed outbox records
```

Store idempotency decisions in durable storage scoped by actor and intent. Use an atomic conditional update, a transaction and a durable event outbox to avoid losing a notification between commit and publication. Assume at-least-once delivery. Enforce scope at stream connection and on each read. Recover gaps with a fresh snapshot. Budget for database failover, reconnect storms, stale tabs and deployment rollback. These are design extensions. The supplied API is single-process and forgets its data when restarted.

## Low-level design

The LLD answers **which files own the behavior, which values flow between them and how a failure changes the next step**.

### File and route map

```text
relay-course/
  ANGULAR-MASTERY.md      LEARNING_LOG.md
  web/                    early HTML, CSS, JS and Bootstrap
  ts-lab/                 independent compiler, daily programs and dist/
  api/                    api.mjs and api.test.mjs
  desk/
    angular.json          package.json, package-lock.json and proxy.json
    src/
      main.ts             global styles.scss and index.html
      app/
        app.ts            shell, app.config.ts and app.routes.ts
        ticket.ts         types, seed.ts and parsing functions
        core/             session, API, notices, live feed and tab sync
        queue/            list, card, detail, facade, reducer and store
        editor/           create, resolve, validation and dirty draft
        shared/           status, controls, directives and overlays
        reports/          lazy summary, counts and widgets
        settings/         user preferences
        labs/             isolated alternatives and probes
    e2e/                  Playwright flows
  docs/                   decisions, diagrams, measurements and runbook
  labs/  scripts/  ops/   small simulations, quality checks and local host
```

| Path | View and owner | Control |
| --- | --- | --- |
| / and /tickets | Redirect to list, query q/status/page | QueuePage listens to URL, shell owns nav |
| /tickets/new | Create editor, registered before :id | Agent or lead, dirty guard |
| /tickets/:id | Detail with optional edit dialog | Resolve from detail read, handle 404 |
| /tickets/:id/edit | Optional full editor for deep links | Owner or lead on active, either writer on new |
| /reports/summary | Lazy lead summary | Guard and server both check |
| /settings, /help, /status | Preferences, public help, public status | Isolate public rendering from private queue |
| /labs/create, /labs/large | Alternative forms and performance | Development exercises |
| /forbidden, /missing, ** | Recovery with link back | Wildcard last |

### Types and component contracts

```ts
export type Priority = 'normal' | 'high';
export type Status = 'new' | 'active' | 'resolved';
export type Actor = 'Mira' | 'Leo' | 'Tess';
export interface CreateTicket {
  title: string;
  priority: Priority;
  tags: readonly string[];
}
export interface Ticket extends CreateTicket {
  id: string;
  version: number;
  status: Status;
  owner: Actor | null;
  note: string | null;
  createdAt: string;
}
export type Command =
  | {action:'take'}
  | {action:'resolve'; note:string}
  | {action:'reopen'}
  | ({action:'edit'} & CreateTicket);
export interface Page {
  items: readonly Ticket[];
  total: number;
  counts: Record<Status,number>;
  rev: number;
}
export interface Hint { id:string; version:number; rev?:number }
```

IDs match `^R-[0-9]+$`. Require positive safe integer versions, an integer revision starting at zero and a valid UTC timestamp. Titles are trimmed, 5–80 JavaScript string length units. Tags are trimmed, lowercase, unique, 1–20 units each, at most three. Resolve requires a trimmed 5–240 unit note. The server generates ids, owner changes, timestamps and versions. A UI persona cannot assign a different owner via request fields. A full guard validates every field and array member, including status/owner/note consistency. Validate JSON at the network boundary before constructing a typed record.

| Owner | Inputs and outputs | Lifetime and decisions |
| --- | --- | --- |
| QueuePage | URL → filter controls, rows and pagination | Normalize q, status and positive page. Reset page on filter changes. Preserve filter on detail navigation. |
| TicketCard | Required readonly ticket → taken(id), edit or resolve intent | Presentation only. Parent checks the command. Use the id as the DOM track key. |
| Editor | Original row and base version → normalized create or command | Local draft, pending, field errors and confirmation. No remote overwrite while dirty. |
| QueueStore | Read-only signals for entities, page IDs, counts and request status | One shared instance per app. Derive displayed rows. No second mutable list or count. |
| QueueFacade | load(query), create(input,key), change(ticket,command), refresh() | Orchestrate HTTP, idempotency and late responses. One live subscription per purpose. |
| TicketsApi | list, get, create, change, reports | Convert unknown payloads, return finite observables and preserve HTTP errors. |
| Notices and Sync | saved$ for local success, Hint for remote invalidation | Separate event occurrences from state. Dispose stream, channel and listeners at session end. |

### Business state machine

```text
Create → new (owner null, v1)
new ──take by agent or lead──→ active (actor owns it)
active ──resolve with valid note──→ resolved (same owner)
resolved ──reopen──→ active (same owner, note cleared)
new or active ──authorized edit──→ same status, revised fields
```

Every accepted edit or action increases that row’s version by exactly one and advances the collection revision. The revision orders mutations across rows in one process lifetime. A create replay returns the original snapshot and produces no new event. Row versions and collection revisions serve different purposes. The page state is separately `idle → loading → ready | empty | error`. A save can be `editing → saving → confirmed | invalid | conflict | uncertain`. Retry an uncertain create with the same key and normalized body. For an uncertain edit, read current server state before deciding.

### Wire contract

Serve locally on `127.0.0.1:4300` through the development proxy. JSON errors use `{"code":"stale"}` or another short code. Send JSON for POST and PATCH. The stream has no private data in this educational model. The local API limits a body to 16 KiB.

| Method and path | Request | Result |
| --- | --- | --- |
| GET /api/tickets | q title substring, status all/new/active/resolved, page ≥1, size 1–100, defaults 1 and 20 | 200 Page, total after filters, counts before filters, items in insertion order |
| GET /api/tickets/R-101 | None | 200 Ticket plus strong ETag `"1"`, missing 404 |
| POST /api/tickets | CreateTicket and Idempotency-Key for one intent | 201 Ticket, Location and ETag. Identical replay 200. Changed normalized body with same key 409. |
| PATCH /api/tickets/R-101 | Command and If-Match with quoted version | 200 Ticket and next ETag, 428 if missing, 412 if stale, 409 if transition invalid |
| GET /api/reports | Leo | 200 counts and rev, others 403 |
| GET /api/events | Browser EventSource or curl -N | Open stream of Hint objects with rev. No history replay. GET again on open or reconnect. |

| Failure | Response in the UI |
| --- | --- |
| 400 malformed, 413 too large, 422 invalid | Explain the bad input. Keep fields. Retry after correction. |
| 401 unknown identity, 403 forbidden | Clear invalid session or show an access message. End unauthorized streams. |
| 404 missing, 405 method mismatch | Return to the queue for missing records. Fix the adapter method for 405. |
| 409 invalid transition or key reuse, 412 stale, 428 precondition missing | Read latest, compare and explain. Never silently replace the draft’s base version. |
| Network error, timeout, 5xx | Read with bounded retry and cancel stale reads. Keep writes uncertain until reconciled. |

### Sequence to reproduce

```text
A and B   GET /api/tickets/R-101        → v1, ETag "1"
A         PATCH {"action":"take"}       → If-Match "1" → 200 v2
API       publish {id:"R-101", version:2, rev:1} to connected clients
A         apply validated response, acknowledge command once, broadcast tab hint
B         keep dirty draft based on v1, refresh canonical v2, show warning
B         already in-flight edit         → If-Match "1" → 412 stale
B         GET v2, compare, user reviews merged draft, explicitly retries as owner
API       authorized edit                → If-Match "2" → 200 v3
Both      refresh filtered page and global totals, retain only freshest versions
```

Use Mira in both tabs for this exercise. Use different browser profiles to demonstrate server delivery. The API may deliver its stream hint before the HTTP acknowledgment. Use a local command id for the acknowledgment and the record version for entity freshness. On a gap or reconnect refetch the active page and any open detail. When resetting the reference process discard the old session generation before comparing revisions. Do not broadcast a remote hint again.

### How to choose a communication mechanism

| Need | Mechanism | Late arrival and cleanup |
| --- | --- | --- |
| Parent gives a card a ticket | input.required | Reads current input. Child emits intent via [output](https://angular.dev/guide/components/outputs), which does not bubble up the DOM. |
| Two-way value for a reusable control | model | Parent receives the value-change output. Preserve a single owner. |
| Current queue count or selected record | signal, computed, linkedSignal | Readers see current state. Prefer computed for a pure derivation, linkedSignal for a resettable choice. |
| Save notice to unrelated live listeners | Private Subject, expose asObservable | No replay. Bind with AsyncPipe or [takeUntilDestroyed](https://angular.dev/ecosystem/rxjs-interop/take-until-destroyed). |
| Current seeded stream or bounded history | BehaviorSubject or ReplaySubject(2) | Replay according to semantics. Do not replay transient success notifications by mistake. |
| Timed search, cancellation or multiple sources | RxJS switchMap, combineLatest, interop | Use a single subscription boundary. An [effect](https://angular.dev/guide/signals/effect) is for synchronizing with an external system. |
| Same-origin tabs in the same storage partition | [BroadcastChannel](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API) | No durable history. Close it. Refetch on focus or visibility when unavailable. |
| Different browsers observing committed work | [Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) | Close on sign-out. Reconcile after gaps. Consider polling for low frequency or WebSocket for genuine two-way streaming. |

### Worked Angular example · one action, three observations

After Day 047 use this as a **separate lab component** at `desk/src/app/labs/broadcast-lab.ts`. It also works as a guided preview after setup. Import `BroadcastLab` into the existing App component’s imports and place `<app-broadcast-lab />` once in its template. Start the app with `cd desk` followed by `npm start`. This example uses two same-tab listeners. Browser tabs and server push arrive on Days 077–080.

```ts
import {Component, Injectable, computed, inject, input, output, signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {Subject} from 'rxjs';

@Injectable()
class MiniQueue {
  private readonly ids = signal<readonly string[]>(['R-101', 'R-104']);
  readonly next = computed(() => this.ids()[0] ?? null);
  readonly count = computed(() => this.ids().length);
  private readonly accepted = new Subject<string>();
  readonly taken$ = this.accepted.asObservable();

  take(id: string) {
    if (!this.ids().includes(id)) return;
    this.ids.update(all => all.filter(value => value !== id));
    this.accepted.next(id);
  }
}

@Component({
  selector: 'app-take-one',
  template: `<button type="button" class="btn btn-primary"
    (click)="taken.emit(id())">Take {{ id() }}</button>`
})
class TakeOne {
  readonly id = input.required<string>();
  readonly taken = output<string>();
}

@Component({
  selector: 'app-broadcast-lab',
  providers: [MiniQueue],
  imports: [TakeOne],
  template: `
    <section class="container py-3">
      <h2>New tickets: {{ queue.count() }}</h2>
      @if (queue.next(); as id) {
        <app-take-one [id]="id" (taken)="queue.take($event)" />
      } @else { <p>All taken</p> }
      <p role="status">{{ toast() }}</p>
      <p>Actions seen: {{ seen() }}</p>
    </section>`
})
export class BroadcastLab {
  readonly queue = inject(MiniQueue);
  readonly toast = signal('');
  readonly seen = signal(0);
  constructor() {
    this.queue.taken$.pipe(takeUntilDestroyed()).subscribe(id => this.toast.set('Took ' + id));
    this.queue.taken$.pipe(takeUntilDestroyed()).subscribe(() => this.seen.update(n => n + 1));
  }
}
```

**Trace the first click.** The child receives R-101. The output supplies that string as `$event` to the parent. The mini service removes it from the *new* ids. Its computed count falls from 2 to 1. The Subject then sends R-101 to both subscribers. One writes “Took R-101” and one advances the action counter to 1. The next button names R-104. Click again to see zero new, All taken and Actions seen: 2. A repeated service call with R-101 is ignored. Destroying this lab releases its subscriptions. Its provider is deliberately isolated so practice does not change the main queue.

**Try it yourself.** Add a third subscriber after the first click. Predict why it receives only R-104 while a late count reader immediately sees 1. Write one test per prediction. A real queue changes the ticket’s status instead of removing its id from the whole database.

## Weekly roadmap

Each row is five ordered practice days. The fifth day closes with a practical demonstration. Requirements are defined above. Use the week link for primary reading.

| Week | Days | Main topic | Demonstrate | Scenarios |
| --- | --- | --- | --- | --- |
| 01 | 001–005 | [First page and responsive CSS](https://developer.mozilla.org/en-US/docs/Learn_web_development) | Build the first ticket view at 360 and 1280 px and explain what the browser rendered. | R1 R8 |
| 02 | 006–010 | [JavaScript and browser events](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) | Build a small form that saves a ticket in memory and redraws the queue without a refresh. | R1 R2 R7 |
| 03 | 011–015 | [Strict TypeScript from the beginning](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) | Compile five independent programs and demonstrate a bad request rejected before execution. | R1 R2 R3 |
| 04 | 016–020 | [Advanced types and domain design](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html) | Prove that the compiler blocks an illegal edit and runtime code blocks a malformed payload. | R2 R3 R4 |
| 05 | 021–025 | [Bootstrap 5 and responsive UI](https://getbootstrap.com/docs/5.3/getting-started/introduction/) | Deliver a keyboard-friendly queue, filters and details panel using locally installed Bootstrap CSS. | R1 R2 R8 |
| 06 | 026–030 | [Angular workspace and templates](https://angular.dev/essentials) | Replace the starter page with a four-ticket Angular queue and an executable component test. | R1 R8 |
| 07 | 031–035 | [Component contracts and composition](https://angular.dev/guide/components) | Make two reusable controls and demonstrate precisely which component owns a change. | R1 R3 R6 |
| 08 | 036–040 | [Dependency injection and lifecycle](https://angular.dev/guide/di) | Demonstrate one shared queue, an isolated draft per editor and zero leaked listeners. | R4 R6 R7 |
| 09 | 041–045 | [Signals and reactive state](https://angular.dev/guide/signals) | Derive counts and selection without copying state, then explain cleanup, equality and cancellation. | R1 R3 R6 R7 |
| 10 | 046–050 | [RxJS and in-app broadcasting](https://angular.dev/ecosystem/rxjs-interop) | Show two live subscribers, one late subscriber and cancellation of a slow search. | R1 R2 R6 R7 |
| 11 | 051–055 | [Navigation and URL ownership](https://angular.dev/guide/routing) | Open a filtered detail link directly, refresh it, navigate back and protect an unsaved edit. | R1 R4 R5 |
| 12 | 056–060 | [Typed reactive forms](https://angular.dev/guide/forms/typed-forms) | Create and edit tickets with usable error messages and preserve unsaved work during validation. | R2 R3 R4 |
| 13 | 061–065 | [Signal Forms and reusable controls](https://angular.dev/guide/forms/signals/overview) | Deliver a second create form that sends exactly the same payload and select one production path. | R2 R4 R7 |
| 14 | 066–070 | [HTTP and a local Node API](https://nodejs.org/api/http.html) | Run a real local service, prove permissions and demonstrate stale writes with repeatable tests. | R1 R2 R3 R4 R5 R6 |
| 15 | 071–075 | [Angular HTTP and reliable UX](https://angular.dev/guide/http) | Replace fixtures with live data and prove the difference between empty, failed, slow and stale results. | R1 R2 R3 R4 R7 |
| 16 | 076–080 | [Broadcasting across components, tabs and users](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API) | Trace one successful save across scopes, suppress duplicates and recover from a missed notification. | R3 R4 R6 R7 |
| 17 | 081–085 | [State, scale and consistency](https://angular.dev/guide/signals) | Keep visible rows, detail and global totals consistent through retries and concurrent changes. | R1 R4 R6 R10 |
| 18 | 086–090 | [Bootstrap depth and Angular composition](https://getbootstrap.com/docs/5.3/customize/overview/) | Build a reusable, themed, accessible set of controls and migrate a legacy widget. | R1 R6 R8 |
| 19 | 091–095 | [Vitest, HTTP tests and Playwright](https://angular.dev/guide/testing) | Demonstrate a regression caught at each testing level, with a trace from a two-tab test. | R1 R2 R3 R4 R5 R6 R9 |
| 20 | 096–100 | [Accessibility, languages and security](https://angular.dev/best-practices/security) | Complete a queue flow with a keyboard in two locales and demonstrate server-enforced permissions. | R5 R7 R8 |
| 21 | 101–105 | [Measure and improve performance](https://angular.dev/best-practices/performance) | Produce a reproducible comparison for bundle size, interactions and large queues. | R1 R8 R9 |
| 22 | 106–110 | [Rendering, hydration and offline behavior](https://angular.dev/guide/ssr) | Serve public help without JavaScript and demonstrate a safe degraded experience for the private queue. | R7 R9 R10 |
| 23 | 111–115 | [Delivery, operations and scalable design](https://angular.dev/tools/cli/deployment) | Rebuild from a clean copy, serve deep links, practice rollback and defend a design change. | R5 R9 R10 |
| 24 | 116–120 | [Independent capstone and teaching](https://angular.dev/style-guide) | Hand the project to a fresh learner and defend both the happy path and a failed concurrent edit. | R1–R10 |

## Daily lessons

The daily examples build on previous work. Read Setup at each tool introduction. Start each scenario with the stated data. If the server is already running, save and refresh instead of launching another copy. Use the weekly links for additional reading.

### Day 001 · HTML and the browser

**Week 01** · First page and responsive CSS · R1 R8 · [Reading](https://developer.mozilla.org/en-US/docs/Learn_web_development)

**Feature.** Display the first request. Create the web folder and use a text editor to save this complete file as UTF-8.

**Before coding.** Use a new course folder. A text editor and browser are all you need.

**Build in** `web/index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Relay Desk</title>
</head>
<body>
  <main>
    <h1>Relay Desk</h1>
    <article>
      <h2>R-101 · Printer offline</h2>
      <p>Status: New</p>
    </article>
  </main>
</body>
</html>
```

**How it works.** HTML labels content. The head describes the document. The body is what you see. The h1 names the page and the h2 names one request. A closing tag ends an element.

**Run and inspect.** Double-click web/index.html in your file manager. Compare the tab title with the big heading. Open Inspect → Elements and expand main.

**Expect.** The tab says Relay Desk. Below the heading are R-101 · Printer offline and Status: New.

**Your turn.** Change only the h2 to Wi-Fi drops, save and reload. Predict what stays the same. Restore Printer offline.

### Day 002 · Semantic structure and navigation

**Week 01** · First page and responsive CSS · R1 R8 · [Reading](https://developer.mozilla.org/en-US/docs/Learn_web_development)

**Feature.** Create a queue and a keyboard shortcut past the header. Move the article into the named section. Add a second article for R-102.

**Build in** `web/index.html`

```html
<a href="#queue">Skip to queue</a>
<header><h1>Relay Desk</h1></header>
<main id="queue" tabindex="-1">
  <h2>Queue</h2>
  <article><h3>R-101 · Printer offline</h3><p>Status: New</p></article>
  <article><h3>R-102 · VPN disconnects</h3><p>Status: Active</p></article>
</main>
```

**How it works.** A fragment matches an id. The main landmark and nested headings let a reader navigate by meaning. A negative tabindex allows the main region to receive focus.

**Run and inspect.** Replace the old body contents, reload, press Tab then Enter. Look at the end of the address.

**Expect.** The address ends in #queue and main is the target. The heading outline has one h1, one h2 and two h3s.

**Your turn.** Change the target id only. Diagnose the broken link and repair it.

### Day 003 · Forms and native constraints

**Week 01** · First page and responsive CSS · R1 R8 · [Reading](https://developer.mozilla.org/en-US/docs/Learn_web_development)

**Feature.** Collect a title and priority. Insert a form after the heading. Give both controls names and visible labels.

**Build in** `web/index.html`

```html
<form>
  <label for="title">Title</label>
  <input id="title" name="title" required minlength="5" maxlength="80">
  <label>Priority <select name="priority">
    <option>normal</option><option>high</option>
  </select></label>
  <button type="submit">Create</button>
</form>
```

**How it works.** The for and id values connect a label to its control. The browser checks constraints before a submit. A plain form defaults to a GET navigation. Saving comes later.

**Run and inspect.** Open the file. Type VPN manually and press Create. Then enter VPN drops and choose high.

**Expect.** The first submission shows a validation hint. The second includes title and priority in the URL. Reloading still shows only the original queue.

**Your turn.** Test five spaces. Explain why the product will need trimming beyond HTML validation.

### Day 004 · CSS cascade, box model and focus

**Week 01** · First page and responsive CSS · R1 R8 · [Reading](https://developer.mozilla.org/en-US/docs/Learn_web_development)

**Feature.** Style the two cards. Link styles.css in the head with `<link rel="stylesheet" href="styles.css">`. Add the rules below, then inspect padding.

**Build in** `web/styles.css`

```css
* { box-sizing: border-box; }
:root { --accent: #174797; }
body { font: 1rem/1.5 system-ui; margin: 1rem; }
article { padding: 1rem; border: 1px solid #8292ab; border-radius: .6rem; }
article h3 { color: var(--accent); }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
```

**How it works.** A selector chooses elements. Specificity and source order decide which matching declaration wins within a layer. Border-box counts padding and borders inside an assigned width.

**Run and inspect.** Reload, Tab to the input, then inspect an article in DevTools → Computed → box model.

**Expect.** A blue outline follows keyboard focus. Cards have an internal gap between heading and border.

**Your turn.** Add h3 { color: red } at the end. Explain why article h3 still wins. Remove the experiment.

### Day 005 · Grid, Flexbox and media queries

**Week 01** · First page and responsive CSS · R1 R8 · [Reading](https://developer.mozilla.org/en-US/docs/Learn_web_development)

**Feature.** Wrap the two articles in a div with class tickets. Keep controls usable on phones and place two cards side by side on wider screens.

**Build in** `web/index.html` and `web/styles.css`

```css
.tickets { display: grid; gap: 1rem; margin-block: 1rem; }
form { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; }
input { min-width: 0; max-width: 100%; }
@media (min-width: 48rem) {
  .tickets { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
article { overflow-wrap: anywhere; }
```

**How it works.** Flexbox arranges items along an axis. Grid coordinates tracks across rows and columns. A min-width query adds space only when the viewport can afford it.

**Run and inspect.** Use responsive mode at 360 and 1280 CSS pixels. Increase the page zoom to 200%.

**Expect.** Cards stack at 360 and form two equal columns at 1280 at normal zoom. Controls wrap without hiding the button.

**Your turn.** Paste a long unbroken title. Find the declaration preventing overflow and explain rem versus px.

**Week 01 demonstration.** Build the first ticket view at 360 and 1280 px and explain what the browser rendered. Record the evidence and one part you could rebuild unaided.

### Day 006 · Values, variables and strings

**Week 02** · JavaScript and browser events · R1 R2 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

**Feature.** Describe one ticket as data. Install the Node LTS listed in Setup. Create this small program before connecting it to the browser.

**Build in** `web/d06.mjs`

```js
const id = 'R-101';
let title = '  Printer offline  ';
title = title.trim();
const high = true;
console.log(`${id} · ${title} · ${high ? 'high' : 'normal'}`);
```

**How it works.** A string holds text. A boolean holds true or false. const protects the binding and let permits reassignment. The question mark selects one of two values. Backticks allow interpolation.

**Run and inspect.** Open a terminal at the course root. Run each line of the shell block below once.

```bash
node --version
npm --version
node web/d06.mjs
```

**Expect.** Version lines appear, then R-101 · Printer offline · high.

**Your turn.** Set high to false. Try reassigning id, read the error, then remove that assignment.

### Day 007 · Functions, conditions and boundaries

**Week 02** · JavaScript and browser events · R1 R2 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

**Feature.** Extract a repeatable title check. Return early for the wrong kind of input and measure the trimmed length.

**Build in** `web/d07.mjs`

```js
function validTitle(value) {
  if (typeof value !== 'string') return false;
  const n = value.trim().length;
  return n >= 5 && n <= 80;
}
console.log([null, ' VPN ', 'Paper'].map(validTitle));
```

**How it works.** A parameter names a local input. return ends that call. Both comparisons must pass. map calls the same function once per item.

**Run and inspect.** Run the program and point at the return used for each input.

```bash
node web/d07.mjs
```

**Expect.** The three results are false, false, true.

**Your turn.** Supply strings with 4, 5, 80 and 81 letters using repeat(). Write down the two inclusive boundaries.

### Day 008 · Objects, arrays and immutable updates

**Week 02** · JavaScript and browser events · R1 R2 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

**Feature.** Count unresolved tickets and mark a new one active on a copy. Add the other two fixture rows once this works.

**Build in** `web/d08.mjs`

```js
const rows = [{id:'R-101', status:'new'}, {id:'R-103', status:'resolved'}];
const next = rows.map(t => t.id === 'R-101' ? {...t, status:'active'} : t);
console.log(next.filter(t => t.status !== 'resolved').length);
console.log(rows[0].status, next[0].status, rows[1] === next[1]);
```

**How it works.** Each object groups related values. filter selects items and spread copies the changed object one level deep. Unchanged references can be shared. No nested data changed here.

**Run and inspect.** Run first with two records, then extend the array from the fixture table.

```bash
node web/d08.mjs
```

**Expect.** Initially you see 1 and new active true. Four fixture records yield 3 unresolved.

**Your turn.** Use reduce to count each status and compare the total with rows.length. What changes if you assign directly to t.status?

### Day 009 · DOM events and closure state

**Week 02** · JavaScript and browser events · R1 R2 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

**Feature.** Attach a deferred classic script to the HTML using `<script defer src="app.js"></script>` in the head. Keep a counter between submissions and append a safe heading.

**Before coding.** Use the browser for the interaction. A syntax or dependency check alone cannot verify the screen.

**Build in** `web/app.js`

```js
const form = document.querySelector('form');
let next = 105;
form.addEventListener('submit', event => {
  event.preventDefault();
  const title = String(new FormData(form).get('title') ?? '').trim();
  if (title.length < 5 || title.length > 80) return;
  const card = document.createElement('article');
  const h = document.createElement('h3');
  h.textContent = `R-${next++} · ${title}`;
  card.append(h);
  document.querySelector('.tickets').append(card);
  form.reset();
});
```

**How it works.** The callback runs later and can still access next. preventDefault keeps the page loaded. textContent treats the string as text. Native submit supports Enter as well as clicking.

**Run and inspect.** Open web/index.html. Submit Paper jam, then Cable missing via Enter.

```bash
node --check web/app.js
```

**Expect.** R-105 and R-106 appear without a page reload. Reload restores only the fixtures.

**Your turn.** Add the priority and a visible whitespace-only error. Try a title containing `<b>demo</b>` and check that the tags remain literal.

### Day 010 · Promises, async functions and recovery

**Week 02** · JavaScript and browser events · R1 R2 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

**Feature.** Simulate waiting for a save. Disable the button, await the save before appending the card, show a role=status message, and always unlock the form. Initialize a local Git repository here if one does not exist.

**Before coding.** In the new course folder, run git init once if it is outside any repository. Complete the callback using the Day 009 code.

**Build in** `web/app.js`

```js
function save(title) {
  return new Promise((resolve, reject) => {
    setTimeout(() => title === 'Fail me'
      ? reject(new Error('Retry save')) : resolve(title), 400);
  });
}
// Inside the async submit callback after validation:
button.disabled = true;
try { appendCard(await save(title)); form.reset(); }
catch (error) { notice.textContent = error.message; }
finally { button.disabled = false; }
```

**How it works.** An async callback yields control at await, so the page can paint a pending state. A rejected promise goes to catch. finally runs either way. Move the Day 009 card creation and ID allocation inside appendCard.

**Run and inspect.** After the syntax check, submit Fail me and then edit it to Paper jam. Inspect the working tree with git status.

```bash
node --check web/app.js
git --version
git status --short
```

**Expect.** Fail me stays editable, no ID is consumed and Retry save appears. The successful attempt adds one card after a pause.

**Your turn.** Guard the submit callback against a second submit while pending. Explain why a page reload still loses the card.

**Week 02 demonstration.** Build a small form that saves a ticket in memory and redraws the queue without a refresh. Record the evidence and one part you could rebuild unaided.

### Day 011 · Compiler, inference and annotations

**Week 03** · Strict TypeScript from the beginning · R1 R2 R3 · [Reading](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

**Feature.** Create the isolated ts-lab project using Setup. Annotate a function parameter and let the compiler infer its output.

**Before coding.** Complete Day 011 setup in Setup first. Keep the compiler separate from desk.

**Build in** `ts-lab/d11.ts`

```ts
function label(id: number, title: string) {
  return `R-${id} · ${title.trim()}`;
}
console.log(label(101, ' Printer offline '));
```

**How it works.** TypeScript checks calls before the program runs. The emitted JavaScript contains no number or string annotation. Compilation and running are separate operations.

**Run and inspect.** Compile, open dist/d11.js inside ts-lab and run the emitted file using the block below.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d11.js
```

**Expect.** The terminal prints R-101 · Printer offline. The JavaScript has no parameter type annotations.

**Your turn.** Pass '101' instead of 101. Read the diagnostic and correct the call. Do not run old output after a failed compile.

### Day 012 · Interfaces, optional fields and null

**Week 03** · Strict TypeScript from the beginning · R1 R2 R3 · [Reading](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

**Feature.** Make an unassigned ticket display a useful name. Model an optional nested owner and freeze the id at compile time.

**Build in** `ts-lab/d12.ts`

```ts
interface Row { readonly id: string; owner?: { name: string } | null }
function person(row: Row): string {
  return row.owner?.name ?? 'Unassigned';
}
console.log(person({id:'R-101'}), person({id:'R-102', owner:{name:'Mira'}}));
```

**How it works.** An interface describes required structure. A missing owner or a null owner stops optional chaining. A nullish fallback still allows the empty string.

**Run and inspect.** Compile and run. Compare omitted, null and named owners.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d12.js
```

**Expect.** The first two printed labels are Unassigned and Mira. Explicit null also gives Unassigned.

**Your turn.** Try mutating a readonly id. Contrast the type error with what happens to ordinary objects at runtime.

### Day 013 · Literal types, unions and exhaustive checks

**Week 03** · Strict TypeScript from the beginning · R1 R2 R3 · [Reading](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

**Feature.** Restrict status to three values and derive the next action. Make missing cases fail during compilation.

**Build in** `ts-lab/d13.ts`

```ts
type Status = 'new' | 'active' | 'resolved';
function action(s: Status): string {
  switch (s) {
    case 'new': return 'Take';
    case 'active': return 'Resolve';
    case 'resolved': return 'Reopen';
    default: { const impossible: never = s; return impossible; }
  }
}
console.log(action('active'));
```

**How it works.** Each case narrows the remaining possibilities. never represents the empty set after covering every variant.

**Run and inspect.** Run the program. Add a fourth literal called paused to the union and compile again.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d13.js
```

**Expect.** The first run prints Resolve. The extra status makes the assignment to never fail.

**Your turn.** Remove paused, then use a discriminated union to require a note only on a resolve command.

### Day 014 · Functions, generics and collections

**Week 03** · Strict TypeScript from the beginning · R1 R2 R3 · [Reading](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

**Feature.** Find any record with an id while preserving extra fields. Start with a single-item array and test a missing key.

**Build in** `ts-lab/d14.ts`

```ts
function findById<T extends {id:string}>(items: readonly T[], id:string): T | undefined {
  return items.find(item => item.id === id);
}
const items = [{id:'R-101', priority:'high'}];
console.log(findById(items,'R-101')?.priority, findById(items,'R-999') ?? 'Missing');
```

**How it works.** T stands for the actual record type at the call site. The constraint lets the implementation read id. A lookup can fail, so the return type includes undefined.

**Run and inspect.** Compile and run both lookups. Hover over the first result in an editor.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d14.js
```

**Expect.** The console prints high Missing. The editor still knows about priority.

**Your turn.** Use an array of people with id and name. Try a record without id and explain the error.

### Day 015 · Modules, unknown and runtime guards

**Week 03** · Strict TypeScript from the beginning · R1 R2 R3 · [Reading](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)

**Feature.** Parse an untrusted JSON value at a boundary. Move the exported function to guard.ts and the last two lines into d15.ts with the import described below.

**Build in** `ts-lab/guard.ts` and `ts-lab/d15.ts`

```ts
export function hasId(x: unknown): x is {id:string} {
  return typeof x === 'object' && x !== null &&
    'id' in x && typeof x.id === 'string' && /^R-[0-9]+$/.test(x.id);
}
const value: unknown = JSON.parse('{"id":"R-101"}');
console.log(hasId(value) ? value.id : 'Rejected');
```

**How it works.** Use import {hasId} from './guard.js' in d15.ts. NodeNext resolves the emitted extension. JSON syntax and domain shape are separate checks. A predicate narrows only the fields it tested.

**Run and inspect.** Run the valid example, then change the JSON id to the number 101.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d15.js
```

**Expect.** The valid input prints R-101 and the number yields Rejected.

**Your turn.** Wrap parsing in try/catch for broken JSON. Extend the guard to validate status instead of asserting the whole Ticket type.

**Week 03 demonstration.** Compile five independent programs and demonstrate a bad request rejected before execution. Record the evidence and one part you could rebuild unaided.

### Day 016 · Utility types and exact options

**Week 04** · Advanced types and domain design · R2 R3 R4 · [Reading](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)

**Feature.** Build a create payload that leaves server fields out. Then permit partial edits of only the editable fields.

**Build in** `ts-lab/d16.ts`

```ts
interface Row { id:string; title:string; priority:'high'|'normal'; version:number }
type Create = Omit<Row, 'id'|'version'>;
type Patch = Partial<Pick<Row, 'title'|'priority'>>;
const input = {title:'Paper jam',priority:'high'} satisfies Create;
const edit: Patch = {priority:'normal'};
console.log({...input, ...edit});
```

**How it works.** Omit subtracts keys. Pick selects keys. Partial makes them optional. satisfies checks compatibility while retaining useful literal types. At runtime the later spread wins.

**Run and inspect.** Compile, run and inspect the merged object.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d16.js
```

**Expect.** Paper jam remains and priority is normal.

**Your turn.** Add version to the edit literal, then try title set to undefined. Explain exactOptionalPropertyTypes and why server allowlists still matter.

### Day 017 · Mapped, indexed and conditional types

**Week 04** · Advanced types and domain design · R2 R3 R4 · [Reading](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)

**Feature.** Give every state a label and infer the item inside an asynchronous page. Compare the mapped type with Record.

**Build in** `ts-lab/d17.ts`

```ts
const states = ['new','active','resolved'] as const;
type State = typeof states[number];
type Labels = { [K in State]: string };
type Item<T> = T extends readonly (infer U)[] ? U : never;
const labels: Labels = {new:'New',active:'Active',resolved:'Resolved'};
const value: Item<Awaited<Promise<typeof states>>> = 'active';
console.log(labels[value]);
```

**How it works.** as const retains literal members. Indexing the tuple with number gets their union. Awaited unwraps the promise type and infer captures the array member.

**Run and inspect.** Run the program, then remove the active key and compile.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d17.js
```

**Expect.** You see Active before the compiler flags the missing key.

**Your turn.** Restore it. Derive a template literal type for labels such as ticket.active and reject ticket.closed.

### Day 018 · Classes, private data and injection

**Week 04** · Advanced types and domain design · R2 R3 R4 · [Reading](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)

**Feature.** Create a replaceable repository and count its records through a typed interface. Inject the dependency as an argument.

**Build in** `ts-lab/d18.ts`

```ts
interface ReadPort { all(): readonly string[] }
class Memory implements ReadPort {
  #ids = ['R-101','R-102'];
  all() { return [...this.#ids]; }
}
function count(port: ReadPort) { return port.all().length; }
console.log(count(new Memory()), count({all: () => []}));
```

**How it works.** The caller depends on the shape of ReadPort. A class or a plain fake can provide it. The private field protects the backing list and the returned copy isolates changes.

**Run and inspect.** Run with the class, then a fake that returns nothing.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d18.js
```

**Expect.** The two counts are 2 and 0.

**Your turn.** Add an asynchronous port returning `Promise<readonly string[]>` and await it. Explain why an interface alone cannot be an Angular injection token.

### Day 019 · Pure reducers and discriminated results

**Week 04** · Advanced types and domain design · R2 R3 R4 · [Reading](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)

**Feature.** Write a predictable take operation. Represent success and failure as distinct object shapes. Keep the input unchanged.

**Build in** `ts-lab/d19.ts`

```ts
type Row = {status:'new'|'active'; version:number};
type Result = {ok:true; row:Row} | {ok:false; error:'busy'};
function take(t:Row):Result {
  if (t.status !== 'new') return {ok:false,error:'busy'};
  return {ok:true,row:{status:'active', version:t.version+1}};
}
const r = take({status:'new',version:1});
if (r.ok) console.log(r.row.version, take(r.row).ok);
```

**How it works.** A reducer calculates a next value from an input. The ok discriminant controls which fields are safe to read. This miniature model omits people until the full contract.

**Run and inspect.** Run take twice using the first returned row.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d19.js
```

**Expect.** The first version becomes 2 and the repeated call returns false.

**Your turn.** Add a stale-version failure before the busy check and exhaustively label both errors.

### Day 020 · Type tests and runtime tests

**Week 04** · Advanced types and domain design · R2 R3 R4 · [Reading](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)

**Feature.** Make the two checks fail for different reasons. Put a type expectation beside a runtime assertion and run both stages separately.

**Build in** `ts-lab/d20.ts`

```ts
type Priority = 'normal' | 'high';
const rank = (p:Priority) => p === 'high' ? 0 : 1;
// @ts-expect-error deliberately invalid priority, checked but never executed
if (false) rank('urgent');
if (rank('high') >= rank('normal')) throw Error('wrong order');
console.log('Priority order OK');
```

**How it works.** A stale expectation triggers a compiler diagnostic if the next line becomes legal. The thrown error checks real values after types have vanished.

**Run and inspect.** Compile and run. Widen Priority to string, restore it, then swap the two numbers in rank.

```bash
cd ts-lab
npx tsc -p tsconfig.json && node dist/d20.js
```

**Expect.** The correct program prints Priority order OK. Widening fails the type test. Swapping ranks fails at runtime.

**Your turn.** Restore both. Write a second test for R-101 taken twice with different expected versions. Separate pure domain functions from executable examples.

**Week 04 demonstration.** Prove that the compiler blocks an illegal edit and runtime code blocks a malformed payload. Record the evidence and one part you could rebuild unaided.

### Day 021 · Local packages and Reboot

**Week 05** · Bootstrap 5 and responsive UI · R1 R2 R8 · [Reading](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

**Feature.** Install Bootstrap locally in web. Place its stylesheet before styles.css. Remove custom global rules that duplicate the reset. Keep the focus rule.

**Build in** `web/index.html`

```html
<link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="./styles.css">
```

**How it works.** A package lock records resolved versions. Reboot supplies element defaults. A later declaration of equal specificity can override an earlier one.

**Run and inspect.** Run the install once from the root. Open the file offline. Inspect the button after adding class="btn btn-primary".

```bash
cd web
npm init -y
npm install --save-exact bootstrap@5.3.9
npm ls bootstrap
```

**Expect.** The button uses Bootstrap styling and the CSS request succeeds from disk.

**Your turn.** Temporarily misspell bootstrap.min.css. Find the failed request in Network and fix it.

### Day 022 · Containers, columns and gutters

**Week 05** · Bootstrap 5 and responsive UI · R1 R2 R8 · [Reading](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

**Feature.** Move the filter form into aside and the cards into section. Replace the outer layout with this structure. Preserve the skip target on main.

**Before coding.** Use the browser for the interaction. A syntax or dependency check alone cannot verify the screen.

**Build in** `web/index.html`

```html
<main id="queue" tabindex="-1" class="container py-4">
  <div class="row g-3">
    <aside class="col-12 col-lg-3">Filters</aside>
    <section class="col-12 col-lg-9" aria-label="Tickets">Queue</section>
  </div>
</main>
```

**How it works.** Columns share a twelve-unit grid. g-3 sets both gutters. The lg rules take effect at 992 CSS pixels in the stock grid.

**Run and inspect.** Reload at 991 and 992 px. Inspect the computed width of each column.

```bash
cd web
npm ls bootstrap
node --check app.js
```

**Expect.** The two regions stack at 991. At 992 they split the row into quarters, one for filters and three for the queue.

**Your turn.** Add a half-width middle layout at md. Explain why a container and a row serve different purposes.

### Day 023 · Utilities, cards and tables

**Week 05** · Bootstrap 5 and responsive UI · R1 R2 R8 · [Reading](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

**Feature.** Give each card an id, a text badge and an action. Add a separate summary table with caption, scoped column headings and a responsive wrapper.

**Before coding.** Use the browser for the interaction. A syntax or dependency check alone cannot verify the screen.

**Build in** `web/index.html` and `web/app.js`

```html
<article class="card p-3">
  <div class="d-flex flex-wrap align-items-center gap-2">
    <h3 class="h6 mb-0 me-auto">R-101 · Printer offline</h3>
    <span class="badge text-bg-danger">High</span>
    <button class="btn btn-outline-primary" type="button">Details</button>
  </div>
</article>
```

**How it works.** Utility classes set one layout property at a time. me-auto absorbs free space at the logical end. A visual h6 does not change heading semantics. The word High survives loss of color.

**Run and inspect.** Render the four fixtures. Resize to 360 px. Compare the summary table with the cards.

```bash
cd web
npm ls bootstrap
node --check app.js
```

**Expect.** Badges remain readable and only an oversized table scrolls horizontally within its wrapper. Details is a visual placeholder today.

**Your turn.** Set dir=rtl in a copy and load Bootstrap’s RTL CSS. Compare logical spacing with a hard-coded left margin.

### Day 024 · Form feedback and accessible alerts

**Week 05** · Bootstrap 5 and responsive UI · R1 R2 R8 · [Reading](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

**Feature.** Make whitespace errors visible on submit and clear them when corrected. Add form-control, form-select and form-label classes. Link the error to its field.

**Before coding.** Use the browser for the interaction. A syntax or dependency check alone cannot verify the screen.

**Build in** `web/index.html` and `web/app.js`

```html
<input class="form-control" id="title" name="title"
  aria-describedby="title-help" required minlength="5" maxlength="80">
<div id="title-help" class="invalid-feedback" role="alert">
  Enter 5 to 80 characters after trimming.
</div>
```

**How it works.** Set is-invalid and aria-invalid together in the invalid branch. Native length checks and trimmed validation differ. Focus the first failing control and keep persistent help separate.

**Run and inspect.** Submit five spaces, then enter Paper jam. Inspect the accessibility tree for the description.

```bash
cd web
npm ls bootstrap
node --check app.js
```

**Expect.** The whitespace error is both visible and associated with Title. It clears after correction and the success message appears once.

**Your turn.** Make a 2-field failure. Verify that the first failing control receives focus and previously entered data survives.

### Day 025 · Dialogs, collapse and color modes

**Week 05** · Bootstrap 5 and responsive UI · R1 R2 R8 · [Reading](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

**Feature.** Implement Details with a native dialog styled with Bootstrap utilities. Add a disclosure for filters and a dark-mode toggle using data-bs-theme. Use the same dialog for all cards.

**Before coding.** Use the browser for the interaction. A syntax or dependency check alone cannot verify the screen.

**Build in** `web/index.html` and `web/app.js`

```html
<dialog id="details" aria-labelledby="detail-title" class="border-0 rounded p-4">
  <h2 id="detail-title">Ticket details</h2>
  <form method="dialog"><button class="btn btn-secondary">Close</button></form>
</dialog>
```

**How it works.** Call showModal() on the selected dialog, populate text safely and restore focus to the opener. Scope the creation listener to the create form. A native dialog owns focus while Bootstrap supplies presentation.

**Run and inspect.** Open two different details in sequence. Press Escape, switch themes and collapse the filter with a button linked by aria-controls and aria-expanded.

```bash
cd web
npm ls bootstrap
node --check app.js
```

**Expect.** The heading follows the chosen card. Escape returns to its button. The disclosure and color mode remain independent.

**Your turn.** Compare a standalone Bootstrap plugin on an isolated element with the native dialog. Initialize once, dispose on removal and avoid two owners for visibility.

**Week 05 demonstration.** Deliver a keyboard-friendly queue, filters and details panel using locally installed Bootstrap CSS. Record the evidence and one part you could rebuild unaided.

### Day 026 · CLI, standalone components and boot

**Week 06** · Angular workspace and templates · R1 R8 · [Reading](https://angular.dev/essentials)

**Feature.** Create the app with the setup command. Trace main.ts → bootstrapApplication → App → the app-root host. Replace the generated App with this complete first screen and update its starter test to expect Relay Desk.

**Before coding.** Run Day 026 setup in Setup first. Keep the generated workspace and providers.

**Build in** `desk/src/app/app.ts`

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<main class="container py-4"><h1>{{ name }}</h1></main>`
})
export class App {
  readonly name = 'Relay Desk';
}
```

**How it works.** The decorator gives Angular the host and view metadata. Interpolation reads the class field and escapes text. The CLI builds TypeScript and templates together. Preserve the generated providers in app.config.ts.

**Run and inspect.** After scaffolding, run the tests and start the server. Visit http://localhost:4200. Change name and save, then restore it.

```bash
cd desk
npx ng test --watch=false
npm start
```

**Expect.** One h1 reads Relay Desk. The test passes and the browser reloads after a save. There is no ticket yet.

**Your turn.** Find the host selector in src/index.html. Predict the result of a mismatch and check the console before restoring it.

### Day 027 · Bindings and event handlers

**Week 06** · Angular workspace and templates · R1 R8 · [Reading](https://angular.dev/essentials)

**Feature.** Move the inline view to app.html via templateUrl. Add a details button and a boolean field named expanded initialized to false. Install Bootstrap in desk and add its CSS to angular.json as described in Setup.

**Before coding.** Follow the Bootstrap styles entry in Setup after the npm install step and before starting the server.

**Build in** `desk/src/app/app.ts` and `app.html`

```html
<button class="btn btn-primary" type="button"
  [attr.aria-expanded]="expanded" [class.active]="expanded"
  (click)="expanded = !expanded">Details</button>
@if (expanded) { <p>Printer offline</p> }
```

**How it works.** Parentheses listen for an event. Square brackets bind a value. Attribute binding writes ARIA text. A template event schedules the component for checking. A local boolean is enough for this first toggle.

**Run and inspect.** Restart the dev server after the style configuration change. Click Details twice with DevTools open.

```bash
cd desk
npm install --save-exact bootstrap@5.3.9
npm start
```

**Expect.** The paragraph appears and disappears. aria-expanded alternates between true and false.

**Your turn.** Add a disabled property binding. Compare [disabled]="false" with the literal disabled="false".

### Day 028 · Built-in control flow and identity

**Week 06** · Angular workspace and templates · R1 R8 · [Reading](https://angular.dev/essentials)

**Feature.** Generate ticket.ts and seed.ts from the LLD. Read the fixture array in App. Render the queue and add a switch for the status text.

**Build in** `desk/src/app/app.html, ticket.ts` and `seed.ts`

```html
@for (t of tickets; track t.id) {
  <article class="card p-3">
    <h2 class="h6">{{ t.id }} · {{ t.title }}</h2>
    @switch (t.status) {
      @case ('new') { <span>New</span> }
      @case ('active') { <span>Active</span> }
      @case ('resolved') { <span>Resolved</span> }
    }
  </article>
} @empty { <p>No tickets</p> }
```

**How it works.** The loop associates a DOM view with each stable id. The switch chooses a branch. The empty branch is part of the loop and intentionally visible.

**Run and inspect.** Render the seed, reverse a copy and then supply an empty list.

```bash
cd desk
npm start
```

**Expect.** Four cards initially appear. Reversing reorders them. An empty array shows No tickets once.

**Your turn.** Put an uncontrolled checkbox in each row, check one and reorder. Compare track t.id with tracking the index. Restore id tracking.

### Day 029 · Pipes and locale-aware output

**Week 06** · Angular workspace and templates · R1 R8 · [Reading](https://angular.dev/essentials)

**Feature.** Show a creation timestamp in UTC with DatePipe and uppercase priorities with UpperCasePipe. Add both to component imports. Write a pure pipe mapping status to a friendly label.

**Build in** `desk/src/app/app.ts, app.html` and `status-label.ts`

```html
<time [attr.datetime]="t.createdAt">
  {{ t.createdAt | date:'yyyy-MM-dd HH:mm':'UTC' }}
</time>
<span>{{ t.priority | uppercase }}</span>
```

**How it works.** Pipes transform display values without rewriting the source. A pure pipe runs when its inputs change. The time element retains a machine-readable value.

**Run and inspect.** Inspect R-101 in the browser and compare its display with the fixture ISO string.

```bash
cd desk
npm start
```

**Expect.** You see 2026-01-05 09:00 and HIGH. The original timestamp remains in datetime.

**Your turn.** Test an invalid date at the parser boundary. Add a missing-value placeholder before the pipe.

### Day 030 · Template tests and strict compilation

**Week 06** · Angular workspace and templates · R1 R8 · [Reading](https://angular.dev/essentials)

**Feature.** Test the rendered card count with the CLI test runner. Add a test for the empty state using a new fixture. Keep strictTemplates enabled. Configure TestBed with imports: [App] and any router providers the root uses before creating the fixture.

**Build in** `desk/src/app/app.spec.ts`

```ts
it('shows the four seed tickets', async () => {
  const fixture = TestBed.createComponent(App);
  await fixture.whenStable();
  expect(fixture.nativeElement.querySelectorAll('article')).toHaveLength(4);
});
```

**How it works.** TestBed creates a component with Angular’s bindings. whenStable waits for scheduled rendering. Querying the DOM proves that the loop is visible. Import TestBed and the Vitest functions.

**Run and inspect.** Run the suite. Deliberately change 4 to 5, confirm this test fails, then restore 4.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Both the seed and empty tests pass after restoration. The deliberate failure identifies the exact expected and received counts.

**Your turn.** Misspell t.priority in the template and run npx ng build inside desk. Explain the difference between a compile error and a failed assertion.

**Week 06 demonstration.** Replace the starter page with a four-ticket Angular queue and an executable component test. Record the evidence and one part you could rebuild unaided.

### Day 031 · Required inputs and one-way data

**Week 07** · Component contracts and composition · R1 R3 R6 · [Reading](https://angular.dev/guide/components)

**Feature.** Extract TicketCard. Import it into App and bind [ticket]="t" inside the loop. Read ticket().title in the new template.

**Build in** `desk/src/app/queue/ticket-card.ts`

```ts
readonly ticket = input.required<Readonly<Ticket>>();
```

**How it works.** The parent supplies a record. The child reads the current value via a signal, a function that tracks reads. Readonly guards top-level writes at compile time.

**Run and inspect.** Remove the binding and build, restore it and render four cards.

```bash
cd desk
npm start
```

**Expect.** The compiler requires the missing input. Restoring it renders the original list.

**Your turn.** Use an optional compact input with booleanAttribute. Check a bare compact attribute and a bound false value.

### Day 032 · Typed outputs and a parent command

**Week 07** · Component contracts and composition · R1 R3 R6 · [Reading](https://angular.dev/guide/components)

**Feature.** Wire Take on each new card to a parent method. Emit only the id. In App validate the transition, assign Mira and replace the matching row via map.

**Build in** `desk/src/app/queue/ticket-card.ts` and `app.html`

```ts
readonly taken = output<string>();
take() { this.taken.emit(this.ticket().id); }
// Parent template: <app-ticket-card [ticket]="t" (taken)="take($event)" />
```

**How it works.** output is an explicit component event. Angular outputs do not bubble to arbitrary ancestors. The owner checks the action and supplies the resulting record back to the card.

**Run and inspect.** Reset fixtures. Click Take on R-101. Observe the output payload and card title.

```bash
cd desk
npm start
```

**Expect.** One event carries R-101. New falls to one. Active becomes two. No other owner changes.

**Your turn.** Move the card inside an intermediate component. Forward the output explicitly and explain why a distant listener alone missed it.

### Day 033 · Two-way model binding

**Week 07** · Component contracts and composition · R1 R3 R6 · [Reading](https://angular.dev/guide/components)

**Feature.** Build a compact QueueDensity component with a toggle. Bind [(compact)]="dense" in App and switch spacing with a class binding.

**Build in** `desk/src/app/queue/queue-density.ts`

```ts
readonly compact = model(false);
toggle() { this.compact.update(current => !current); }
```

**How it works.** model combines a writable input with its matching change output. This is appropriate for a control value. Ticket mutations still go through an explicit command.

**Run and inspect.** Toggle twice, then set dense in the parent through a separate reset button.

```bash
cd desk
npm start
```

**Expect.** Both controls agree on the same value and no ticket data changes.

**Your turn.** Expand the banana-in-a-box syntax into [compact] and (compactChange). Identify the direction of each arrow.

### Day 034 · Projection and template fragments

**Week 07** · Component contracts and composition · R1 R3 R6 · [Reading](https://angular.dev/guide/components)

**Feature.** Create QueuePanel with a named heading slot and a default content slot. Project the list. Use ng-template and NgTemplateOutlet to reuse a single empty-state fragment in two filters.

**Build in** `desk/src/app/shared/queue-panel.ts` and `queue-panel.html`

```html
<section class="p-3 border rounded">
  <header><ng-content select="[panelTitle]" /></header>
  <ng-content />
</section>
```

**How it works.** Projection places parent-owned content in a child layout. A template fragment is instantiated on demand. Wrap conditional work in a fragment when it should be created lazily.

**Run and inspect.** Pass an h2 with panelTitle and the queue as ordinary content. Empty each filter.

```bash
cd desk
npm start
```

**Expect.** The heading appears once above the rows. Both empty cases reuse the same wording.

**Your turn.** Pass a context variable into the template so one view says No new tickets. Explain which component supplies its data.

### Day 035 · Attribute directives and event delegation

**Week 07** · Component contracts and composition · R1 R3 R6 · [Reading](https://angular.dev/guide/components)

**Feature.** Make the high-priority accent reusable. Apply a standalone directive to ticket cards and expose a host class. Keep a visible High label.

**Build in** `desk/src/app/shared/priority-mark.ts`

```ts
@Directive({
  selector: '[priorityMark]',
  host: { '[class.border-danger]': "priorityMark() === 'high'" }
})
export class PriorityMark {
  readonly priorityMark = input.required<Ticket['priority']>();
}
```

**How it works.** A directive adds behavior to an existing host. The selector and binding share the attribute name. Host bindings update with inputs. Import Directive and input from Angular core.

**Run and inspect.** Bind [priorityMark]="ticket().priority" on the article. Inspect R-101 and a normal card.

```bash
cd desk
npm start
```

**Expect.** Only high priority has the accent. The text still carries meaning without CSS.

**Your turn.** Add a native click listener to the container and compare event.target with currentTarget. Explain why this differs from the taken output.

**Week 07 demonstration.** Make two reusable controls and demonstrate precisely which component owns a change. Record the evidence and one part you could rebuild unaided.

### Day 036 · Services and injection scope

**Week 08** · Dependency injection and lifecycle · R4 R6 R7 · [Reading](https://angular.dev/guide/di)

**Feature.** Move the fixture list and take method into QueueStore. Provide it at root. Read it in both the header and list via inject. Use a signal for changes across sibling components.

**Build in** `desk/src/app/queue/queue-store.ts`

```ts
@Injectable({providedIn: 'root'})
export class QueueStore {
  private readonly rows = signal<readonly Ticket[]>(seed);
  readonly tickets = this.rows.asReadonly();
  // Add take(id) and update rows with a new array.
}
```

**How it works.** The injector constructs the shared service on demand. Both components depend on one instance. asReadonly hides set and update. It does not freeze objects.

**Run and inspect.** Click Take, then temporarily add QueueStore to the list component’s providers and repeat.

```bash
cd desk
npm start
```

**Expect.** One root instance keeps both views consistent. A second local instance leaves the header behind.

**Your turn.** Remove the extra provider. Add an editor-scoped Draft service and show that opening a second editor starts a separate draft.

### Day 037 · Tokens, factories and test doubles

**Week 08** · Dependency injection and lifecycle · R4 R6 R7 · [Reading](https://angular.dev/guide/di)

**Feature.** Introduce a configurable API base and a read port for fixtures. Resolve both using concrete injection tokens. Override the base in a test.

**Build in** `desk/src/app/core/ports.ts`

```ts
export const API_BASE = new InjectionToken<string>('API_BASE', {
  providedIn: 'root', factory: () => '/api'
});
export const READ = new InjectionToken<ReadPort>('READ');
```

**How it works.** An interface disappears at runtime. The token object remains as the lookup key. Register READ with useClass for an adapter and useValue for a fake. A factory can use inject in its creation context.

**Run and inspect.** In TestBed override API_BASE to /fake before injection. Test a fake returning an empty queue.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** The test sees /fake and zero rows. The normal application continues using /api and seeds.

**Your turn.** Create a second token with the same description. Observe the missing provider, then import the original token.

### Day 038 · Hooks, queries and focus

**Week 08** · Dependency injection and lifecycle · R4 R6 R7 · [Reading](https://angular.dev/guide/di)

**Feature.** Focus the title field once when the editor opens. Declare a #title reference on the input. Log the first input change, initialization, view initialization and destruction in a probe component.

**Build in** `desk/src/app/editor/ticket-editor.ts`

```ts
readonly titleBox = viewChild.required<ElementRef<HTMLInputElement>>('title');
constructor() {
  afterNextRender(() => this.titleBox().nativeElement.focus());
}
```

**How it works.** Inputs arrive after construction. ngOnChanges runs before ngOnInit for bound initial changes. A view query resolves the element after rendering. A contentChild query searches projected content.

**Run and inspect.** Create the editor using @if, then remove and reopen it. Inspect document.activeElement and hook logs.

```bash
cd desk
npm start
```

**Expect.** Each mount focuses the title once and each removal logs destruction once. Typing does not steal focus back.

**Your turn.** Try reading the required query in the constructor before rendering. Explain the timing failure and restore the callback.

### Day 039 · Cleanup and browser-only work

**Week 08** · Dependency injection and lifecycle · R4 R6 R7 · [Reading](https://angular.dev/guide/di)

**Feature.** Show the online state as a hint. Listen for online and offline after rendering and release both handlers through DestroyRef. Start with unknown state.

**Build in** `desk/src/app/shared/network-hint.ts`

```ts
private readonly destroy = inject(DestroyRef);
readonly online = signal<boolean | null>(null);
// In the constructor:
afterNextRender(() => {
  const c = new AbortController();
  const sync = () => this.online.set(navigator.onLine);
  for (const e of ['online','offline'])
    window.addEventListener(e, sync, {signal:c.signal});
  sync();
  this.destroy.onDestroy(() => c.abort());
});
```

**How it works.** The browser signal here is an AbortSignal, a cancellation handle. Angular’s signal stores the latest boolean. navigator.onLine alone cannot prove that your API works.

**Run and inspect.** Toggle offline in Network, reconnect, destroy the component and repeat with a call counter.

```bash
cd desk
npm start
```

**Expect.** One mounted component responds once per change. A destroyed instance receives no callbacks.

**Your turn.** Keep the browser online but stop a mock service later. Explain why API errors need their own state.

### Day 040 · Zoneless change detection and OnPush

**Week 08** · Dependency injection and lifecycle · R4 R6 R7 · [Reading](https://angular.dev/guide/di)

**Feature.** Demonstrate a delayed update with a plain field, then a template-read signal. Compare an in-place object mutation with replacing an input on an isolated child.

**Build in** `desk/src/app/queue/change-probe.ts`

```ts
readonly message = signal('Waiting');
start() {
  setTimeout(() => this.message.set('Ready'), 250);
}
```

**How it works.** A signal read in a template notifies Angular when its value changes. A timer changing an ordinary field alone can leave a zoneless view stale. A new input reference also notifies a checked parent’s OnPush child.

**Run and inspect.** Show {{ message() }}. Press Start and wait without interacting. Repeat with the plain-field probe and no other events.

```bash
cd desk
npm start
```

**Expect.** The signal version displays Ready unaided. Log the ordinary field and DOM separately to expose any incidental refresh.

**Your turn.** Bridge an external callback with markForCheck on the plain version. Explain why repeated detectChanges calls would obscure the cause.

**Week 08 demonstration.** Demonstrate one shared queue, an isolated draft per editor and zero leaked listeners. Record the evidence and one part you could rebuild unaided.

### Day 041 · Writable signals and immutability

**Week 09** · Signals and reactive state · R1 R3 R6 R7 · [Reading](https://angular.dev/guide/signals)

**Feature.** Expose queue actions, plus a query signal and reset. In QueueStore use this pattern with the full domain transition function. Compare set and update.

**Build in** `desk/src/app/queue/queue-store.ts`

```ts
readonly query = signal('');
take(id:string) {
  this.rows.update(all => all.map(t =>
    t.id === id && t.status === 'new'
      ? {...t, status:'active' as const, owner:'Mira', version:t.version+1}
      : t));
}
```

**How it works.** set replaces a value. update reads the last value before computing the next. By default Object.is compares references. Mutating a nested field can leave dependent readers unaware.

**Run and inspect.** Reset fixtures and take R-101 twice via a test. Set query to VPN and then clear it with set('').

```bash
cd desk
npm start
```

**Expect.** R-101 becomes active at version 2 and stays there. The field resets. Filtering is added next.

**Your turn.** Prove an unchanged row keeps its identity. Return the original array as well for a rejected command.

### Day 042 · Computed filters and dynamic dependencies

**Week 09** · Signals and reactive state · R1 R3 R6 R7 · [Reading](https://angular.dev/guide/signals)

**Feature.** Give an input the reference #search, bind [value]="query()" and use (input)="query.set(search.value)" with the store prefix where needed, and render visible(). Add a newCount computed over all rows for the header. Keep the count independent of the query.

**Build in** `desk/src/app/queue/queue-store.ts`

```ts
readonly visible = computed(() => {
  const q = this.query().trim().toLowerCase();
  return this.rows().filter(t => t.title.toLowerCase().includes(q));
});
readonly newCount = computed(() =>
  this.rows().filter(t => t.status === 'new').length);
```

**How it works.** A computed signal is lazy and memoized. It tracks only signals read during its last evaluation. A new dependency invalidates the cache when that dependency changes.

**Run and inspect.** Start from seed, type vpn, then zz and clear. Count recomputations during two consecutive reads without a write.

```bash
cd desk
npm start
```

**Expect.** The visible counts are 1, 0 and 4. The header stays at 2 new. A second unchanged read uses the cache.

**Your turn.** Add a showAll branch that returns rows before reading query. While active, test whether typing invalidates that computed value.

### Day 043 · Linked selection and equality

**Week 09** · Signals and reactive state · R1 R3 R6 R7 · [Reading](https://angular.dev/guide/signals)

**Feature.** Choose the first visible id by default. Let a user choose another row. Preserve that choice only while it remains visible.

**Build in** `desk/src/app/queue/queue-store.ts`

```ts
readonly selected = linkedSignal<readonly Ticket[], string | null>({
  source: this.visible,
  computation: (rows, prev) => {
    const id = prev?.value;
    return id && rows.some(t => t.id === id) ? id : rows[0]?.id ?? null;
  }
});
```

**How it works.** A linked signal is writable and also recalculates when its source changes. The previous value lets a valid manual choice survive a refresh. Keep this selection local until routing owns detail IDs.

**Run and inspect.** Choose R-102. Search VPN, then Printer, then zz.

```bash
cd desk
npm start
```

**Expect.** Selection remains R-102, falls back to R-101, then becomes null. No missing row is dereferenced.

**Your turn.** Compare equal-by-id with equal-by-id-and-version on a separate signal. Show which would suppress a real status change.

### Day 044 · Effects, untracked reads and cleanup

**Week 09** · Signals and reactive state · R1 R3 R6 R7 · [Reading](https://angular.dev/guide/signals)

**Feature.** Persist only the density preference, after a short delay. Set up an effect in the constructor, log the new count incidentally and clear its timer on the next run. Handle unavailable storage.

**Build in** `desk/src/app/core/preferences.ts`

```ts
effect(onCleanup => {
  const compact = this.compact();
  const sample = untracked(() => this.store.newCount());
  const timer = setTimeout(() => this.savePreference(compact, sample), 200);
  onCleanup(() => clearTimeout(timer));
});
```

**How it works.** An effect synchronizes reactive state with an external system. untracked excludes the sample from dependencies. Initialize the browser preference before enabling writes. savePreference stores only compact.

**Run and inspect.** Wait for initialization, then toggle density rapidly three times and take a ticket after the timer fires.

```bash
cd desk
npm start
```

**Expect.** Only the last pending preference persists. Changing the queue alone schedules no new save.

**Your turn.** Destroy before 200 ms and inspect the write count. Replace storage with a throwing fake and keep the page usable.

### Day 045 · Async resource, idle and abort

**Week 09** · Signals and reactive state · R1 R3 R6 R7 · [Reading](https://angular.dev/guide/signals)

**Feature.** Load a read-only preview for selected by using a delayed fixture function. Pass its AbortSignal into the delay, cancel the timer and reject on abort. Surface idle, loading, error and data.

**Build in** `desk/src/app/queue/preview.ts`

```ts
readonly preview = resource({
  params: () => this.store.selected() ?? undefined,
  loader: ({params, abortSignal}) => loadFixture(params, abortSignal)
});
```

**How it works.** Undefined params suppress the read. A new selection aborts the previous load. Check error() and hasValue() before value(). A write may already have committed when a client cancels, so keep this API for reads.

**Run and inspect.** Delay R-101 by 600 ms and R-102 by 50 ms. Switch quickly, clear selection and simulate one failed load with reload().

```bash
cd desk
npm start
```

**Expect.** Only R-102 appears after the switch. Clearing leads to idle. A failed preview can recover without changing the list.

**Your turn.** Use a spy to record abortion of the slow request. Defend the choice between computed, linkedSignal, effect and resource for each field.

**Week 09 demonstration.** Derive counts and selection without copying state, then explain cleanup, equality and cancellation. Record the evidence and one part you could rebuild unaided.

### Day 046 · Observables and subscriptions

**Week 10** · RxJS and in-app broadcasting · R1 R2 R6 R7 · [Reading](https://angular.dev/ecosystem/rxjs-interop)

**Feature.** Build a cold stream for a queue read. Count starts and teardowns. Return a teardown function that cancels a delayed emission.

**Build in** `desk/src/app/queue/reads.spec.ts`

```ts
const rows$ = new Observable<readonly Ticket[]>(observer => {
  starts++;
  const timer = setTimeout(() => { observer.next(seed); observer.complete(); }, 50);
  return () => { clearTimeout(timer); stops++; };
});
const a = rows$.subscribe();
const b = rows$.subscribe();
a.unsubscribe();
b.unsubscribe();
```

**How it works.** A subscription starts a cold producer. next sends values. error or complete terminates it. Explicit unsubscribe releases resources without calling the consumer’s complete handler.

**Run and inspect.** Initialize both counters at zero. Assert immediately after the two unsubscribes, then test one subscriber through completion.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Two starts and two cleanups occur. Early cancellation delivers no array. A completed subscription receives four records once.

**Your turn.** Implement the read with defer and of. Compare synchronous completion with the timed producer.

### Day 047 · Subject, BehaviorSubject and ReplaySubject

**Week 10** · RxJS and in-app broadcasting · R1 R2 R6 R7 · [Reading](https://angular.dev/ecosystem/rxjs-interop)

**Feature.** Broadcast a save notice to a toast and an activity counter. Compare observers that arrive before and after a notice. Expose only the observable to consumers.

**Before coding.** The Worked Angular example at the end of Low-level design provides a complete runnable component for this lesson.

**Build in** `desk/src/app/core/notices.ts`

```ts
private readonly sent = new Subject<{id:string; version:number}>();
readonly saved$ = this.sent.asObservable();
announce(id:string, version:number) { this.sent.next({id, version}); }
```

**How it works.** A Subject multicasts to current listeners synchronously. A BehaviorSubject immediately emits its current seeded value to new subscribers. ReplaySubject(2) replays up to two buffered values. A toast represents an occurrence.

**Run and inspect.** Subscribe A and B, send v2, attach C, send v3. Repeat with the other subjects, accounting for an initial v1 seed.

```bash
cd desk
npm start
```

**Expect.** For Subject, A and B see 2 and 3. C sees only 3. BehaviorSubject gives C 2 then 3. ReplaySubject(2) can include two prior events.

**Your turn.** Navigate away and back. Ensure an old toast never reappears. Explain when a signal is a better home for the current count.

### Day 048 · Debounce, cancellation and retry

**Week 10** · RxJS and in-app broadcasting · R1 R2 R6 R7 · [Reading](https://angular.dev/ecosystem/rxjs-interop)

**Feature.** Build a typeahead backed by a fake observable. Trim queries, ignore repeats, cancel obsolete reads and handle errors inside the inner stream.

**Build in** `desk/src/app/queue/search.ts`

```ts
readonly result$ = this.terms.pipe(
  map(q => q.trim()), debounceTime(250), distinctUntilChanged(),
  switchMap(q => this.api.search(q).pipe(
    map(rows => ({rows, error:false})),
    catchError(() => of({rows:[], error:true}))
  ))
);
```

**How it works.** terms is a `Subject<string>`. switchMap unsubscribes the old inner subscription when a new debounced query arrives. Catching inside leaves the outer input alive. Use AsyncPipe once with an alias.

**Run and inspect.** Emit Printer, wait 300 ms, emit VPN. Delay Printer by a full second. Trigger a fake error then search again.

```bash
cd desk
npm start
```

**Expect.** The slow reply never replaces the later VPN results. The next good query clears the error.

**Your turn.** Move catchError outside switchMap in a test and observe the lost later input. Restore the inner catch and retry a transient read once.

### Day 049 · Choosing flattening and combination operators

**Week 10** · RxJS and in-app broadcasting · R1 R2 R6 R7 · [Reading](https://angular.dev/ecosystem/rxjs-interop)

**Feature.** Prevent double creation. Write timed tests comparing four flattening operators and a dashboard combining filters with a live store. Start with Subjects for clicks, rows and filters. Use of(value).pipe(delay(ms)) as the controllable API fake.

**Build in** `desk/src/app/editor/save.spec.ts`

```ts
const saves$ = clicks.pipe(
  exhaustMap(input => api.create(input).pipe(
    catchError(() => of({kind:'failed' as const}))
  ))
);
const view$ = combineLatest([rows$, filter$]).pipe(
  map(([rows, status]) => rows.filter(t => t.status === status))
);
```

**How it works.** exhaustMap ignores new input during work. concatMap queues it. mergeMap allows overlap. switchMap follows the latest. combineLatest waits for each first value. forkJoin waits for finite completion.

**Run and inspect.** Emit A then B 10 ms apart. Simulate A taking 100 ms and B taking 20 ms. Subscribe once per trial and advance a virtual clock.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Outputs are A for exhaust, A then B for concat, B then A for merge and B for switch. The combined view waits for the filter.

**Your turn.** Leave one source open under forkJoin. Explain why a long-lived stream needs a first-value boundary or combineLatest.

### Day 050 · Signal interop and lifetime

**Week 10** · RxJS and in-app broadcasting · R1 R2 R6 R7 · [Reading](https://angular.dev/ecosystem/rxjs-interop)

**Feature.** Bridge a signal query into a stream and return results to the template as a signal. Consume notices with automatic teardown in the component constructor.

**Build in** `desk/src/app/queue/search.ts`

```ts
readonly terms = toObservable(this.store.query);
readonly result = toSignal(this.result$, {
  initialValue: {rows:[], error:false}
});
// In the constructor:
this.notices.saved$.pipe(takeUntilDestroyed()).subscribe(e => this.flash(e.id));
```

**How it works.** Use the Day 048 pipeline between the two fields in declaration order. toSignal subscribes immediately. toObservable uses reactive stabilization, so several synchronous writes can collapse into one emitted state. A Subject preserves discrete events.

**Run and inspect.** Remove the old AsyncPipe subscription. Set the query three times in one call, send three notices, unmount and send a fourth.

```bash
cd desk
npm start
```

**Expect.** The stabilized query ends at the last value. All three live notices are observed. The destroyed component sees no fourth event.

**Your turn.** Use requireSync with a BehaviorSubject and then a timer in a test. Explain the different outcomes and restore the initialValue path.

**Week 10 demonstration.** Show two live subscribers, one late subscriber and cancellation of a slow search. Record the evidence and one part you could rebuild unaided.

### Day 051 · Routes, links and outlets

**Week 11** · Navigation and URL ownership · R1 R4 R5 · [Reading](https://angular.dev/guide/routing)

**Feature.** Move the list into QueuePage. Keep the persistent header and router-outlet in App. Register the router once and update the Day 030 test to target QueuePage.

**Before coding.** If the generated app already calls provideRouter(routes), update the existing routes array.

**Build in** `desk/src/app/app.routes.ts` and `app.html`

```ts
export const routes: Routes = [
  {path:'', redirectTo:'tickets', pathMatch:'full'},
  {path:'tickets', component:QueuePage, title:'Queue'},
  {path:'**', component:MissingPage, title:'Page not found'}
];
```

**How it works.** The first matching route wins. A full-path redirect avoids matching every URL. RouterLink navigates in the client. RouterLinkActive can expose the current item to assistive technology.

**Run and inspect.** Visit /, /tickets and /typo, then return with an actual link.

```bash
cd desk
npm start
```

**Expect.** The first two show the queue. The third shows a helpful missing page. The shell stays mounted.

**Your turn.** Move the wildcard first in a test. Identify the matching rule that hides the queue and correct the order.

### Day 052 · Parameters, query state and history

**Week 11** · Navigation and URL ownership · R1 R4 R5 · [Reading](https://angular.dev/guide/routing)

**Feature.** Add tickets/new before tickets/:id. Use withComponentInputBinding in provideRouter and a required id input on detail. Read q, status and page from queryParamMap and validate each.

**Build in** `desk/src/app/queue/detail.ts` and `queue-page.ts`

```ts
readonly id = input.required<string>();
readonly row = computed(() =>
  this.store.tickets().find(t => t.id === this.id()));
// From the list:
this.router.navigate(['/tickets', t.id], {queryParamsHandling:'preserve'});
```

**How it works.** A route parameter identifies a resource. Query parameters describe the view. The router now owns navigable state. A computed lookup follows reused components. Replace history while typing, push on deliberate navigation.

**Run and inspect.** Start at /tickets?q=vpn, open R-102, navigate directly to R-101 and then try R-999.

```bash
cd desk
npm start
```

**Expect.** The detail follows the id even if the list filter excludes that row. The missing id has a recovery link. Back restores the filter.

**Your turn.** Pass page=-1 and a nonsense status. Normalize them to page one and all without a redirect loop.

### Day 053 · Nested routes and lazy loading

**Week 11** · Navigation and URL ownership · R1 R4 R5 · [Reading](https://angular.dev/guide/routing)

**Feature.** Add a lead reports feature and its child summary page. Load the routes on demand and keep a child outlet in ReportsShell.

**Build in** `desk/src/app/app.routes.ts` and `reports/reports.routes.ts`

```ts
{
  path: 'reports',
  loadChildren: () => import('./reports/reports.routes').then(m => m.REPORT_ROUTES)
}
// REPORT_ROUTES child entry:
{ path:'summary', loadComponent:() => import('./summary').then(m => m.Summary) }
```

**How it works.** Dynamic import creates a potential split point. Child paths are relative to the parent. Grouping providers at a route can scope report filters independently.

**Run and inspect.** Insert before the wildcard. Use a fresh browser with cache disabled. Visit /tickets and then /reports/summary.

```bash
cd desk
npm start
```

**Expect.** The report code loads on demand, rendering inside the reports shell. Returning to the queue preserves its header.

**Your turn.** Compare eager and lazy builds with preloading off. Record which chunk moved from initial download to navigation.

### Day 054 · Guards, roles and dirty forms

**Week 11** · Navigation and URL ownership · R1 R4 R5 · [Reading](https://angular.dev/guide/routing)

**Feature.** Use simulated session state. Add a functional lead guard that returns a redirect. Add a canDeactivate check for dirty editors with a discard confirmation.

**Build in** `desk/src/app/core/guards.ts`

```ts
export const leadOnly: CanActivateFn = () => {
  const session = inject(Session);
  const router = inject(Router);
  return session.role() === 'lead' || router.parseUrl('/forbidden');
};
```

**How it works.** A guard guides navigation. Authorization also belongs at the API. A UrlTree supplies the alternate route. canMatch can let a different definition match. Define /forbidden outside the guarded branch.

**Run and inspect.** Try a direct reports link as an agent and as a lead. Leave a dirty draft and decline discard.

```bash
cd desk
npm start
```

**Expect.** The agent reaches Forbidden. The lead reaches reports. Declining keeps all unsaved fields.

**Your turn.** Test an expired session. Restore a validated local return path after sign-in and prevent navigation to an external origin.

### Day 055 · Resolvers, titles and router events

**Week 11** · Navigation and URL ownership · R1 R4 R5 · [Reading](https://angular.dev/guide/routing)

**Feature.** Resolve essential detail data before showing the editor. Keep nonessential history asynchronous. Instrument NavigationStart and the end, cancel and error outcomes.

**Build in** `desk/src/app/queue/detail-resolver.ts`

```ts
export const ticketResolver: ResolveFn<Ticket | RedirectCommand> = route => {
  const store = inject(QueueStore);
  const router = inject(Router);
  const row = store.tickets().find(t => t.id === route.paramMap.get('id'));
  return row ?? new RedirectCommand(router.parseUrl('/missing'));
};
```

**How it works.** Register resolve under a ticket key. The example uses loaded fixtures. With HTTP, use a finite detail read and redirect only on 404. A resolver can block navigation, so every pending indicator needs terminal handling.

**Run and inspect.** Add /missing. Navigate to R-101, R-999 and a canceled edit. Log the final event and document title.

```bash
cd desk
npm start
```

**Expect.** Correct records render, missing records redirect and the spinner stops on all three paths.

**Your turn.** Replace the fixture call with a failing finite read. Present a retry action instead of treating a network failure as missing.

**Week 11 demonstration.** Open a filtered detail link directly, refresh it, navigate back and protect an unsaved edit. Record the evidence and one part you could rebuild unaided.

### Day 056 · Template-driven preferences

**Week 12** · Typed reactive forms · R2 R3 R4 · [Reading](https://angular.dev/guide/forms/typed-forms)

**Feature.** Build a small display-name preference with FormsModule. Bind an ordinary field with ngModel and inspect dirty, touched and valid. This nickname is cosmetic.

**Build in** `desk/src/app/settings/preferences.html`

```html
<form #prefs="ngForm" (ngSubmit)="apply()">
  <label>Nickname <input name="alias" [(ngModel)]="alias" required #a="ngModel"></label>
  @if (a.touched && a.invalid) { <small>Enter a name</small> }
  <button [disabled]="prefs.invalid">Apply</button>
</form>
```

**How it works.** ngModel links the control to a field. A name registers it with the parent form. Blur changes touched. An edit changes dirty.

**Run and inspect.** Tab through a blank field, type Sam and submit.

```bash
cd desk
npm start
```

**Expect.** The hint appears after blur. Apply enables for Sam. Only the displayed nickname changes.

**Your turn.** Reset via resetForm and verify both form flags. Explain why a nickname cannot grant a role.

### Day 057 · FormGroup and non-null controls

**Week 12** · Typed reactive forms · R2 R3 R4 · [Reading](https://angular.dev/guide/forms/typed-forms)

**Feature.** Implement /tickets/new with ReactiveFormsModule, visible labels, [formGroup], formControlName and ngSubmit. Call the fixture adapter exactly once for a valid payload.

**Build in** `desk/src/app/editor/create.ts`

```ts
readonly form = new FormGroup({
  title: new FormControl('', {nonNullable:true, validators:[
    Validators.required, Validators.minLength(5), Validators.maxLength(80)]}),
  priority: new FormControl<Ticket['priority']>('normal', {nonNullable:true})
});
```

**How it works.** A group aggregates typed controls. Non-null controls reset to initial values. Normalize with the Day 007 rule before submission. Use getRawValue intentionally when disabled controls belong in a local model.

**Run and inspect.** Submit VPN, five spaces and Paper jam in turn. Reset after success.

```bash
cd desk
npm start
```

**Expect.** Only Paper jam creates R-105. Priority returns to normal. The header and list reflect the same create.

**Your turn.** Disable priority temporarily. Inspect form.value and getRawValue and explain the difference.

### Day 058 · Custom validators and cross-field rules

**Week 12** · Typed reactive forms · R2 R3 R4 · [Reading](https://angular.dev/guide/forms/typed-forms)

**Feature.** Build a resolve form with a status selector and a note. Require a trimmed 5–240 character note only for resolved. Display group errors next to the note.

**Build in** `desk/src/app/editor/resolution-rule.ts`

```ts
export const resolutionRule: ValidatorFn = group => {
  const n = String(group.get('note')?.value ?? '').trim().length;
  return group.get('status')?.value === 'resolved' && (n < 5 || n > 240)
    ? {resolutionLength:true} : null;
};
```

**How it works.** A group validator reads sibling controls together and returns an error map or null. It should avoid changing other controls during validation. Repeat the rule at the server.

**Run and inspect.** Attach at group level. Mark touched on attempted submit. Switch active to resolved with no note, then type Fixed.

```bash
cd desk
npm start
```

**Expect.** The form becomes invalid only for the relevant action and recovers at five characters.

**Your turn.** Test a 241-character note. Link the error with aria-describedby and move focus on invalid submit.

### Day 059 · FormArray and dynamic controls

**Week 12** · Typed reactive forms · R2 R3 R4 · [Reading](https://angular.dev/guide/forms/typed-forms)

**Feature.** Let the editor add or remove up to three tags. Build a typed array and render each control inside formArrayName. Validate uniqueness after trimming and lowercasing.

**Build in** `desk/src/app/editor/tags.ts`

```ts
readonly tags = new FormArray<FormControl<string>>([]);
addTag() {
  if (this.tags.length < 3)
    this.tags.push(new FormControl('', {nonNullable:true}));
}
```

**How it works.** Each control has identity and validation flags. Remove by current index. Track the control object so a middle deletion keeps the remaining input state. Derive the rendered control list via an explicit update if required.

**Run and inspect.** Add print, west and urgent, then remove west. Try PRINT as a third tag.

```bash
cd desk
npm start
```

**Expect.** The two remaining inputs keep their values. A duplicate is flagged and cannot be saved.

**Your turn.** Rebuild a saved array before patching values. Explain why patchValue alone cannot create absent controls.

### Day 060 · Async validation and editing

**Week 12** · Typed reactive forms · R2 R3 R4 · [Reading](https://angular.dev/guide/forms/typed-forms)

**Feature.** Check a proposed title against a delayed mock on blur. Show pending, avoid saving during pending, exclude the current record and handle a failed check. Treat a match as a review step with an explicit override.

**Build in** `desk/src/app/editor/title-review.ts`

```ts
const duplicate: AsyncValidatorFn = control =>
  api.similar(String(control.value).trim(), currentId).pipe(
    take(1),
    map(found => found ? {similar:true} : null),
    catchError(() => of({checkUnavailable:true}))
  );
```

**How it works.** Register with updateOn:'blur'. A finite async validation settles once. Give a confirmed similar title a separate acknowledgment tied to that exact value. Reset it on edit. Similar titles are allowed.

**Run and inspect.** Edit R-101 without changing its title. Create a second Printer offline, acknowledge it, then simulate a timeout.

```bash
cd desk
npm start
```

**Expect.** Self-edit is allowed. A possible duplicate requires local review. A failed check shows retry and preserves the draft.

**Your turn.** Return the older result last. Verify stale validation does not mark the latest title invalid. Explain setValue versus patchValue.

**Week 12 demonstration.** Create and edit tickets with usable error messages and preserve unsaved work during validation. Record the evidence and one part you could rebuild unaided.

### Day 061 · Signal Forms and field trees

**Week 13** · Signal Forms and reusable controls · R2 R4 R7 · [Reading](https://angular.dev/guide/forms/signals/overview)

**Feature.** Add a lab route /labs/create. Use form and FormField from @angular/forms/signals. Bind an input with [formField]="draftForm.title" and a select for priority. Use a mutable form model for the tags field if required by the field tree and copy tags to a readonly payload when submitting.

**Build in** `desk/src/app/labs/signal-create.ts`

```ts
readonly draft = signal<CreateTicket>({title:'', priority:'normal', tags:[]});
readonly draftForm = form(this.draft);
```

**How it works.** The writable signal contains the model. The field tree mirrors its shape. Calling a field returns state with signals for value and flags. Keep the production form independent.

**Run and inspect.** Display draft().title under the control. Type Paper jam, then programmatically replace the model with Printer offline.

```bash
cd desk
npm start
```

**Expect.** Edits reach the signal and a new signal value reaches the input. The typed select still uses normal or high.

**Your turn.** Inspect draftForm.title().touched() before and after blur. Explain the two function calls.

### Day 062 · Schema validation and conditional hints

**Week 13** · Signal Forms and reusable controls · R2 R4 R7 · [Reading](https://angular.dev/guide/forms/signals/overview)

**Feature.** Extend the form initializer with its title schema. Import required, minLength, maxLength and pattern. Render errors only after interaction and add the trimmed domain rule.

**Build in** `desk/src/app/labs/signal-create.ts`

```ts
readonly draftForm = form(this.draft, p => {
  required(p.title, {message:'Enter a title'});
  minLength(p.title, 5);
  maxLength(p.title, 80);
  pattern(p.title, /\S/);
});
```

**How it works.** The callback attaches rules to paths. The non-whitespace pattern catches all-space input. Check trimmed length separately because spaces can pad a short raw value. A field exposes errors() and invalid().

**Run and inspect.** Blur an empty field, then try five spaces, a padded two-letter title and Paper jam.

```bash
cd desk
npm start
```

**Expect.** All three invalid cases receive useful feedback. A valid title clears it.

**Your turn.** Show a Bootstrap is-invalid class alongside a message with a stable id. Test paste as well as typing.

### Day 063 · Submission and server feedback

**Week 13** · Signal Forms and reusable controls · R2 R4 R7 · [Reading](https://angular.dev/guide/forms/signals/overview)

**Feature.** Use FormRoot on the form, bind (submit) to send and import submit from the Signal Forms package. Simulate a rejected save that keeps its values and supports retry.

**Build in** `desk/src/app/labs/signal-create.ts`

```ts
send() {
  void submit(this.draftForm, async field => {
    const input = field().value();
    await this.saveWithFeedback({...input, title:input.title.trim()});
  });
}
```

**How it works.** Bind [formRoot] to draftForm. submit checks form state before the async action. Implement saveWithFeedback to validate normalized data, catch the rejected promise, publish an error signal and reset only on a confirmed save.

**Run and inspect.** Disable while submitting. Try invalid input, a simulated 422, then a valid retry.

```bash
cd desk
npm start
```

**Expect.** No request for invalid data. A rejection keeps the text. A success clears it and updates the queue once.

**Your turn.** Test the same data against the reactive form. Compare exact serialized bodies, pending indicators and reset behavior.

### Day 064 · ControlValueAccessor and custom widgets

**Week 13** · Signal Forms and reusable controls · R2 R4 R7 · [Reading](https://angular.dev/guide/forms/signals/overview)

**Feature.** Wrap two native priority radios for the typed reactive editor. Implement ControlValueAccessor and register NG_VALUE_ACCESSOR with multi:true and useExisting. Give both radios one group label.

**Build in** `desk/src/app/shared/priority-control.ts`

```ts
private change: (v:Priority) => void = () => {};
registerOnChange(fn:(v:Priority)=>void) { this.change = fn; }
writeValue(v:Priority|null) { this.value.set(v ?? 'normal'); }
choose(v:Priority) { if (!this.disabled()) { this.value.set(v); this.change(v); } }
```

**How it works.** writeValue moves a model update into the widget. Only a user edit calls change. Add registerOnTouched, a blur handler and setDisabledState. Signals notify the view. Compare with a Signal Forms custom value control separately.

**Run and inspect.** Patch high, click normal, tab out, disable the control and attempt another click.

```bash
cd desk
npm start
```

**Expect.** Programmatic updates cause no callback loop. One edit produces one callback. Blur marks touched. Disabled blocks changes.

**Your turn.** Write a host test for reset and keyboard arrow navigation. Explain why native controls reduce custom accessibility work.

### Day 065 · Contract parity and form architecture

**Week 13** · Signal Forms and reusable controls · R2 R4 R7 · [Reading](https://angular.dev/guide/forms/signals/overview)

**Feature.** Create a shared normalizer with a strict CreateTicket return type. Drive both editors with the same valid, invalid and stale-input table. Keep the typed reactive editor on /tickets/new for the remaining core labs.

**Build in** `desk/src/app/editor/normalize.spec.ts` and `docs/forms.md`

```ts
it.each([' VPN ', '     ', 'X'.repeat(81)])('rejects %s', title => {
  expect(normalize({title, priority:'normal', tags:[]})).toBeNull();
});
```

**How it works.** A pure boundary keeps rules independent of presentation. The model, submission status and server errors have different lifetimes. Document which system owns each and what would justify migrating.

**Run and inspect.** Run both form suites, including an 80-character valid case, a tag duplicate and a 422 retry.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Both paths produce identical normalized commands and block the same bad values. No double registration of a field.

**Your turn.** Have another learner explain the difference between ngModel, FormControl and a field tree using one keystroke.

**Week 13 demonstration.** Deliver a second create form that sends exactly the same payload and select one production path. Record the evidence and one part you could rebuild unaided.

### Day 066 · HTTP request and response

**Week 14** · HTTP and a local Node API · R1 R2 R3 R4 R5 R6 · [Reading](https://nodejs.org/api/http.html)

**Feature.** Start a local server with node:http. Begin with one route and the seed. Read the method, URL and headers. Add JSON and a status code. The reference implementation at the end can be used piecemeal. Node module extensions such as .mjs enable import syntax without a project install.

**Before coding.** Use the Common fixtures table for seed. The appendix includes complete api.mjs and its tests.

**Build in** `api/api.mjs`

```js
import {createServer} from 'node:http';
createServer((req,res) => {
  res.writeHead(200, {'Content-Type':'application/json'});
  res.end(JSON.stringify({items:seed, total:seed.length}));
}).listen(4300, '127.0.0.1');
```

**How it works.** A port identifies a listener on a host. HTTP defines the request and response. JSON is text on the wire. Define seed before the server and restrict this first handler to GET /api/tickets.

**Run and inspect.** Start in terminal A. From B run curl -i http://127.0.0.1:4300/api/tickets and inspect headers and body separately.

```bash
node api/api.mjs
```

**Expect.** Status 200 and content type application/json precede four records. An unknown route returns a JSON 404 after routing is added.

**Your turn.** Stop A and retry. Explain how a connection failure differs from receiving HTTP 404.

### Day 067 · Filtering and pagination

**Week 14** · HTTP and a local Node API · R1 R2 R3 R4 R5 R6 · [Reading](https://nodejs.org/api/http.html)

**Feature.** Refactor into makeServer and implement list and detail reads. Validate page and size, compute unfiltered counts, then filter before slicing. Add the first Node test from the appendix.

**Build in** `api/api.mjs` and `api/api.test.mjs`

```js
const visible = rows.filter(t => t.title.toLowerCase().includes(q)
  && (status === 'all' || t.status === status));
const start = (page - 1) * size;
const items = visible.slice(start, start + size);
```

**How it works.** Parse q, status, page and size through URL.searchParams. Convert page and size to numbers and reject non-integers. total counts matched records before pagination. counts describes the full authorized queue.

**Run and inspect.** Restart the server after edits. Compare ?q=VPN, ?size=1&page=2, ?page=0 and /api/tickets/R-999.

```bash
node --test api/api.test.mjs
curl -i 'http://127.0.0.1:4300/api/tickets?size=1&page=2'
```

**Expect.** VPN finds R-102. Page two at size one returns R-102. Invalid paging gives 400 and a missing record gives 404.

**Your turn.** Request page 99. Return an empty array with the correct total. Explain the risk of paging by offset while data changes.

### Day 068 · Creation and idempotency

**Week 14** · HTTP and a local Node API · R1 R2 R3 R4 R5 R6 · [Reading](https://nodejs.org/api/http.html)

**Feature.** Parse a size-limited JSON body. Whitelist fields, normalize title and tags, then add POST. Cache the original normalized payload and response for each actor and key.

**Build in** `api/api.mjs`

```js
const index = actor + '/' + key;
const prior = requests.get(index);
if (prior) {
  if (prior.hash !== JSON.stringify(body)) reject(409,'key_reused');
  return send(200,prior.row);
}
```

**How it works.** An idempotency key identifies one create intention across retries. Store a snapshot before responding. This memory map is a teaching aid. A durable system needs atomic storage and an expiry policy.

**Run and inspect.** Restart with a clean seed. Send the identical POST twice, then send a different title using the same key.

```bash
curl -i -X POST http://127.0.0.1:4300/api/tickets -H 'Content-Type: application/json' -H 'Idempotency-Key: lab68' -d '{"title":"Paper jam","priority":"normal","tags":[]}'
```

**Expect.** First 201, replay 200 with R-105, changed input 409. Only one row was created.

**Your turn.** Try invalid tags and a blank title. Verify there is no row, version bump or consumed key after 422.

### Day 069 · Conditional writes and permissions

**Week 14** · HTTP and a local Node API · R1 R2 R3 R4 R5 R6 · [Reading](https://nodejs.org/api/http.html)

**Feature.** Implement PATCH with the transition table and role matrix. Add the reports read and use the demo actor header only in local exercises. Test the role and concurrency cases.

**Build in** `api/api.mjs` and `api/api.test.mjs`

```js
if (!req.headers['if-match']) reject(428,'version_required');
if (req.headers['if-match'] !== '"'+old.version+'"') reject(412,'stale');
const row = {...old,version:old.version+1};
```

**How it works.** The strong ETag includes quotes. Compare the old version after awaiting the body, then validate and replace synchronously. A true multi-process server needs a transactional compare-and-set.

**Run and inspect.** Submit two Take requests with the same quoted version. Then resolve as the wrong actor and with an empty note as the owner.

```bash
node --test api/api.test.mjs
```

**Expect.** Exactly one take succeeds, the other returns 412. Unauthorized and invalid attempts leave version 2 unchanged.

**Your turn.** Retry a second Take with current version 2. Contrast the 409 transition failure with the earlier 412.

### Day 070 · Server-sent events and contracts

**Week 14** · HTTP and a local Node API · R1 R2 R3 R4 R5 R6 · [Reading](https://nodejs.org/api/http.html)

**Feature.** Add /api/events and notify after each successful mutation. Emit only id, version and collection revision. Remove closed responses from the set and stop heartbeat timers. Complete the four reference tests.

**Build in** `api/api.mjs` and `api/api.test.mjs`

```js
stream.write('id: '+rev+'\ndata: '+JSON.stringify(hint)+'\n\n');
```

**How it works.** An SSE response stays open. A blank line ends a message. A collection revision orders changes across records. The server sends no replay history, so reconnecting clients will need a fresh read.

**Run and inspect.** Run tests independently. Restart the API. Leave curl -N open in B and issue the Day 068 command twice in C.

```bash
node --test api/api.test.mjs
curl -N http://127.0.0.1:4300/api/events
```

**Expect.** Four tests pass. The stream shows one R-105 hint and no duplicate on replay. Ctrl+C releases that client.

**Your turn.** Disconnect the listener, create a new row and reconnect. Use a normal GET to recover what the stream missed.

**Week 14 demonstration.** Run a real local service, prove permissions and demonstrate stale writes with repeatable tests. Record the evidence and one part you could rebuild unaided.

### Day 071 · HttpClient and a development proxy

**Week 15** · Angular HTTP and reliable UX · R1 R2 R3 R4 R7 · [Reading](https://angular.dev/guide/http)

**Feature.** Write the proxy configuration from Setup. Create an injectable TicketsApi, inject HttpClient and replace the in-memory list read. Parse unknown data with the full guard before updating the store.

**Before coding.** Create desk/proxy.json from Setup and start node api/api.mjs in another terminal.

**Build in** `desk/src/app/core/tickets-api.ts` and `desk/proxy.json`

```ts
list(q:string, page=1) {
  const params = new HttpParams().set('q',q).set('page',page);
  return this.http.get<unknown>('/api/tickets',{params}).pipe(map(parsePage));
}
```

**How it works.** The browser requests its own /api path. The development server forwards it to port 4300. HttpParams is immutable. Subscribe through a single owner. A generic annotation alone cannot verify external data.

**Run and inspect.** Start the API in A. Start Angular with the proxy in B. Open /tickets and inspect the request in Network. Search vpn.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** The UI shows four initial cards. The filtered page holds one and the header still shows 2 new. The URL uses the Angular origin.

**Your turn.** Return a malformed ticket from a fake handler and show a controlled format error. Remove the old fixture-only resolver.

### Day 072 · Loading, error, empty and retry

**Week 15** · Angular HTTP and reliable UX · R1 R2 R3 R4 R7 · [Reading](https://angular.dev/guide/http)

**Feature.** Represent read state with a tagged union. Place pending and error values inside the switchMap chain. Use a dedicated retry event that can repeat an unchanged query.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/queue/page-state.ts`

```ts
return api.list(q).pipe(
  map(page => ({kind:'ready' as const, page})),
  startWith({kind:'loading' as const}),
  catchError(() => of({kind:'error' as const, message:'Retry queue'}))
);
```

**How it works.** An empty list is a successful result. A failed transport is different. A canceled read cannot clear a newer pending state when each inner stream owns its own state. Render with @let and @switch.

**Run and inspect.** Throttle Network, search zzz, stop the API, trigger retry, restart it and retry the same query.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** A pending indicator precedes No tickets. The stopped API produces Retry queue. Recovery returns No tickets without losing the query.

**Your turn.** Add a bounded timeout and one delayed retry only for temporary read failures. Verify 400 and 403 are never retried.

### Day 073 · Functional interceptors and context

**Week 15** · Angular HTTP and reliable UX · R1 R2 R3 R4 R7 · [Reading](https://angular.dev/guide/http)

**Feature.** Attach the simulated actor only to same-origin /api/ calls. Register with provideHttpClient(withInterceptors([demoActor])). Exclude non-API requests. Reset state on persona changes.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/core/demo-actor.ts` and `app.config.ts`

```ts
export const demoActor: HttpInterceptorFn = (req,next) => {
  const session = inject(Session);
  return req.url.startsWith('/api/')
    ? next(req.clone({setHeaders:{'X-Demo-User':session.name()}}))
    : next(req);
};
```

**How it works.** Request objects are immutable. clone constructs the replacement. An HttpContextToken can opt out of a spinner without sending metadata. This header is a lab switch and gives no identity assurance.

**Run and inspect.** Test reports as Mira then Leo. Request a static asset and inspect its headers. Test an unknown actor.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** Mira gets 403. Leo receives counts. Assets receive no user header. Unknown returns 401 and the session is cleared.

**Your turn.** Add a pending-request counter using finalize. Cancel one of two requests and check the spinner remains until both end.

### Day 074 · Mutations and recovery

**Week 15** · Angular HTTP and reliable UX · R1 R2 R3 R4 R7 · [Reading](https://angular.dev/guide/http)

**Feature.** Wire create, edit, take, resolve and reopen to the API. Generate one UUID per create intent and retain it for an uncertain retry. Store the original version with an editor draft.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/core/tickets-api.ts` and `editor/save.ts`

```ts
change(t:Ticket, command:Command) {
  return this.http.patch<unknown>('/api/tickets/'+encodeURIComponent(t.id),
    command, {headers:{'If-Match':'"'+t.version+'"'}}).pipe(map(parseTicket));
}
```

**How it works.** Subscribe once via an explicit action. Reconcile the response and refresh the current query and aggregates. On 412 preserve the draft, fetch the server row, display a comparison and require a new decision.

**Run and inspect.** Take R-101, resolve with a note, then reopen as Mira. From a separate client submit an edit with the old version.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** The accepted sequence returns versions 2, 3 and 4. A stale edit receives 412 and cannot overwrite version 4.

**Your turn.** Lose the create response after commit in a test. Retry the same payload and key and prove exactly one R-105 exists.

### Day 075 · httpResource and rxResource

**Week 15** · Angular HTTP and reliable UX · R1 R2 R3 R4 R7 · [Reading](https://angular.dev/guide/http)

**Feature.** Prototype a read-only detail panel with httpResource. Build a second isolated example with rxResource using the observable adapter. Choose one for the panel and remove the duplicate call.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/labs/preview.ts`

```ts
readonly detail = httpResource(() => {
  const id = this.selected();
  return id ? '/api/tickets/' + encodeURIComponent(id) : undefined;
}, {parse:parseTicket});
```

**How it works.** httpResource from @angular/common/http reacts to request inputs using HttpClient. rxResource from @angular/core/rxjs-interop accepts a stream factory. Both expose loading and error signals. Use explicit commands for writes.

**Run and inspect.** Select a valid id, an unknown id and no id. For the second variant use rxResource({params: this.selectedId, stream: ({params}) => this.api.get(params)}), returning undefined from selectedId when empty.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** One active implementation makes one read per changed selection. Missing shows error. No id returns idle. The last successful selection can reload.

**Your turn.** Compare timing with a cold unsubscribed HttpClient observable. Demonstrate how reading value() unguarded on error can break a template.

**Week 15 demonstration.** Replace fixtures with live data and prove the difference between empty, failed, slow and stale results. Record the evidence and one part you could rebuild unaided.

### Day 076 · Local broadcast versus shared state

**Week 16** · Broadcasting across components, tabs and users · R3 R4 R6 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API)

**Feature.** Show three outcomes of one confirmed take. Update the store, send a transient toast through Notices and let a sibling read the new count from the store. Make the card emit intent only.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/queue/facade.ts`

```ts
onConfirmed(t:Ticket) {
  if (!this.store.acceptIfNewer(t)) return;
  this.store.refreshPage();
  this.notices.announce(t.id,t.version);
}
```

**How it works.** The store answers what is true now. A Subject reports an occurrence. A component output crosses a direct template boundary. Distinguish local command success from a remote invalidation. Reserve the success toast for the local command.

**Run and inspect.** Take R-101, mount a new header afterwards, then mount another toast host. Run this first with remote transports disabled.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** Both headers show one new. Only the already listening toast host saw the save. A 422 emits nothing.

**Your turn.** Deliver the response twice. Keep one confirmation. Later allow the SSE hint to arrive first and deduplicate the local acknowledgment by command id separately.

### Day 077 · BroadcastChannel and two browser tabs

**Week 16** · Broadcasting across components, tabs and users · R3 R4 R6 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API)

**Feature.** Create one browser-only channel per active session using afterNextRender. Post a validated, versioned hint after a successful local command. Attach a listener in the second tab. Close it at teardown.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/core/tab-sync.ts`

```ts
const channel = new BroadcastChannel('relay.v1');
channel.onmessage = ({data}) => {
  if (isHint(data)) this.sync.invalidate(data);
};
this.destroy.onDestroy(() => channel.close());
// From local success only:
channel.postMessage({id:t.id, version:t.version});
```

**How it works.** Tabs need the same origin and storage partition. Messages are structured clones. The sender updates itself separately. A received hint triggers a read and never a new broadcast. Validate id and positive integer version.

**Run and inspect.** Disable SSE for this drill. Open two tabs at the same Angular URL and take R-101 in A. Inspect Network and counts in B.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** A changes immediately. B refreshes and shows active version 2. There is no repeated ping-pong. A newly opened tab loads from GET.

**Your turn.** Feature-detect BroadcastChannel. Test a blocked channel, then refetch on visibility return and offer a manual Refresh.

### Day 078 · EventSource and remote changes

**Week 16** · Broadcasting across components, tabs and users · R3 R4 R6 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API)

**Feature.** Connect the shell to /api/events after browser render. Safely parse each message, refresh on open and close on sign-out. Handle the retrying state and show a connection hint.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/core/live-feed.ts`

```ts
const feed = new EventSource('/api/events');
feed.onopen = () => this.sync.refresh();
feed.onmessage = e => {
  const hint = safeParseHint(e.data);
  if (hint) this.sync.invalidate(hint);
};
this.destroy.onDestroy(() => feed.close());
```

**How it works.** EventSource is a one-way server stream with reconnect behavior. Angular interceptors do not run for native EventSource. The lab shares one public synthetic queue. A real stream needs its own session and authorization.

**Run and inspect.** Use separate browser profiles so BroadcastChannel cannot help. Create from A, then disconnect and reconnect B. Watch the persistent event request.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** B sees the new id without reloading. A reconnecting B refreshes its snapshot. Invalid JSON cannot crash the queue.

**Your turn.** Compare polling and WebSocket for two-way presence. Write a local fake duplex adapter and show that a reconnect still needs a fresh snapshot.

### Day 079 · Duplicates, ordering and revision gaps

**Week 16** · Broadcasting across components, tabs and users · R3 R4 R6 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API)

**Feature.** Normalize both transports into a single invalidator. Track confirmed row versions and a separate full-page revision. Coalesce bursts. Listen before the initial refresh and ignore superseded reads.

**Build in** `desk/src/app/core/sync.ts`

```ts
const gap = hint.rev !== undefined && hint.rev > this.appliedRev + 1;
if (gap) return this.requestSnapshot();
if ((this.confirmed.get(hint.id) ?? 0) >= hint.version) return;
this.queueRefresh(hint.id, hint.version);
```

**How it works.** An announced version is a target, never proof that data arrived. Advance appliedRev only after applying a coherent page. Use pending maxima per id and a dirty flag during a read. Refetch details whose newer version is missing from the page.

**Run and inspect.** In a test emit row versions 3, 3, 2 with a delayed snapshot, then a collection gap. Return the older snapshot last.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** The row never regresses from 3. Duplicate requests are coalesced. A gap forces a new page read and no remote event creates a local success toast.

**Your turn.** Restart the memory server so revisions reset. On reconnect start a new generation, invalidate the old version map and reconcile retained drafts.

### Day 080 · Two-tab conflict rehearsal

**Week 16** · Broadcasting across components, tabs and users · R3 R4 R6 R7 · [Reading](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API)

**Feature.** Open the same edit in both tabs. Preserve each draft’s base version when a remote hint arrives. Display the local and latest values side by side on conflict and require explicit review.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/editor/conflict.ts` and `docs/live.md`

```ts
const hasConflict = computed(() =>
  dirty() && latest()?.version !== baseVersion()
);
const editHeaders = {'If-Match':'"'+baseVersion()+'"'};
```

**How it works.** A live view version and a draft’s base version can differ. A banner may block an unsafe save, but the server still checks If-Match if the request is already in flight. Keep actor details out of broadcast payloads.

**Run and inspect.** Use version 1 in A and B. Save Printer jam in A. Send the original edit from B in an integration test. Compare, discard or review and resubmit from version 2.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** The ordinary B editor warns about remote changes. An already pending stale request gets 412. Discard shows A. A deliberate merged save can produce version 3.

**Your turn.** Disconnect B before A writes, then reconnect. Document one outcome each for stale edit, lost create response and duplicate SSE.

**Week 16 demonstration.** Trace one successful save across scopes, suppress duplicates and recover from a missed notification. Record the evidence and one part you could rebuild unaided.

### Day 081 · Entity normalization and selectors

**Week 17** · State, scale and consistency · R1 R4 R6 R10 · [Reading](https://angular.dev/guide/signals)

**Feature.** Store canonical entities by id, a separate ordered array of page ids and server totals. Expose a computed list. Keep UI-only filters in the URL.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/queue/entities.ts`

```ts
readonly entities = signal<ReadonlyMap<string, Ticket>>(new Map());
readonly rows = computed(() => this.pageIds().flatMap(id => {
  const row = this.entities().get(id);
  return row ? [row] : [];
}));
```

**How it works.** A map avoids multiple writable copies. Clone before setting and accept newer versions only. A missing page entry does not imply a globally deleted record. Treat an unresolved id as a reason to resync.

**Run and inspect.** Open R-101, filter VPN and update the selected detail from another tab.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** The page contains only R-102. Detail R-101 can still be refreshed. Server counts remain independent of visible rows.

**Your turn.** Cap inactive detail entries and retain the dirty draft separately. Compare allocations for a map clone and a four-item array.

### Day 082 · Optimistic updates and rollback

**Week 17** · State, scale and consistency · R1 R4 R6 R10 · [Reading](https://angular.dev/guide/signals)

**Feature.** Optimistically preview Take on a new row. Store a pending overlay keyed by command id, prevent repeated commands for that row and reconcile it with the canonical response.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/queue/pending.ts`

```ts
const display = computed(() => {
  const row = confirmed();
  const p = pending();
  return p && p.base === row.version ? {...row, ...p.preview} : row;
});
```

**How it works.** An overlay is temporary presentation. Removing the matching overlay uncovers the latest server row even if a remote event arrived meanwhile. Never broadcast predicted success.

**Run and inspect.** Throttle saves. Make one succeed, one return 403 and one return 412 after a newer remote row.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** Pending is visible. Success confirms it. A refusal clears the overlay. A conflict preserves the newest canonical row.

**Your turn.** Simulate a timeout with unknown outcome. Refetch the id before offering a retry and explain why unconditional rollback is unsafe.

### Day 083 · Cache boundaries and sharing

**Week 17** · State, scale and consistency · R1 R4 R6 R10 · [Reading](https://angular.dev/guide/signals)

**Feature.** Share one in-flight read between two consumers, remove it on completion or cancellation and invalidate on mutation. Include principal, q, status, page and size in the key.

**Build in** `desk/src/app/core/read-cache.ts`

```ts
const shared$ = defer(() => load()).pipe(
  finalize(() => inflight.delete(key)),
  shareReplay({bufferSize:1, refCount:true})
);
inflight.set(key, shared$);
```

**How it works.** Check the map before constructing the stream. finalize before sharing runs for the shared producer. Guard deletion by stream identity if replacing entries. Clear caches on persona change and prevent late delivery to a new session.

**Run and inspect.** Subscribe twice before the mock responds. Complete it. Request again after a save and after switching user.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Two simultaneous readers share one GET. Later requests see fresh data. A different identity cannot reuse previous rows.

**Your turn.** Cancel both subscribers midway. Confirm removal and clean retry with HttpTestingController.

### Day 084 · Reducers, facades and store choices

**Week 17** · State, scale and consistency · R1 R4 R6 R10 · [Reading](https://angular.dev/guide/signals)

**Feature.** Implement the same version check as a pure reducer over typed actions, then wrap it in a signal store. Compare a small service with a dedicated state library using an architecture decision record.

**Build in** `desk/src/app/queue/reducer.ts` and `docs/state.md`

```ts
type Action = {type:'arrived'; row:Ticket} | {type:'clear'};
function reduce(old:Ticket|undefined, a:Action) {
  if (a.type === 'clear') return undefined;
  return !old || old.version < a.row.version ? a.row : old;
}
```

**How it works.** A reducer is deterministic for a fixed input history. This one handles a single id. A facade separates component commands from persistence. A library adds conventions that earn their cost when features share complex workflows.

**Run and inspect.** Replay v1, v3, v2, clear for one id. Assert each intermediate value.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Versions are 1, 3, 3, then absent. No reducer performs HTTP or displays a toast.

**Your turn.** Prototype a second facade using an RxJS scan over actions. Record differences in debug history, subscriptions, duplication and onboarding.

### Day 085 · Architecture review under load

**Week 17** · State, scale and consistency · R1 R4 R6 R10 · [Reading](https://angular.dev/guide/signals)

**Feature.** Draw the read and write paths. Simulate 200 users watching a queue, each doing 3 reads per minute. Add a burst of 20 changes and compare naive refresh with batching.

**Build in** `docs/capacity.md` and `labs/load.mjs`

```js
const users = 200, readsPerMinute = 3, changes = 20;
console.log(users * readsPerMinute / 60);
console.log(users * changes, users);
```

**How it works.** Baseline request rate is users times per-user rate. Broadcast multiplies invalidations by observers. The best-case coalesced bound assumes one burst per observer and one page read per burst. This is a model, not a load test.

**Run and inspect.** Run the model and draw API, transactional database and fan-out service. Explain how one event is emitted only after a committed write.

```bash
node labs/load.mjs
```

**Expect.** You see 10 average reads/s, 4000 naive burst reads and 200 ideal coalesced reads. Separate 200 open streams from reads/s.

**Your turn.** Double viewers and vary window length. Discuss cache staleness, stream reconnects, jitter and a missed-event recovery budget.

**Week 17 demonstration.** Keep visible rows, detail and global totals consistent through retries and concurrent changes. Record the evidence and one part you could rebuild unaided.

### Day 086 · Sass variables, maps and utilities

**Week 18** · Bootstrap depth and Angular composition · R1 R6 R8 · [Reading](https://getbootstrap.com/docs/5.3/customize/overview/)

**Feature.** Replace the precompiled Bootstrap CSS entry with one Sass entry in styles.scss. Override primary before importing Bootstrap. Experiment with a separate partial using a map and one extra utility.

**Build in** `desk/src/styles.scss`

```scss
$primary: #264ba1;
@import "bootstrap/scss/bootstrap";
.ticket-selected { border-inline-start: .3rem solid var(--bs-primary); }
```

**How it works.** Sass variables change the generated stylesheet. CSS variables can change at runtime. Bootstrap 5.3’s Sass import order matters. Follow its documented partial sequence for a Utilities API map merge before utilities/api. Record upstream deprecation warnings.

**Run and inspect.** Build and inspect btn-primary and an active card. Check the build contains a single Bootstrap copy.

```bash
cd desk
npx ng build --configuration production
```

**Expect.** Primary reflects the new color and the selected stripe uses the same token. There are no duplicate framework imports.

**Your turn.** Use an application-owned Sass module with @use. If the installed Sass disallows the Bootstrap import chain, keep compiled CSS and practice the utility in an isolated supported Sass build.

### Day 087 · Color modes, RTL and responsive navigation

**Week 18** · Bootstrap depth and Angular composition · R1 R6 R8 · [Reading](https://getbootstrap.com/docs/5.3/customize/overview/)

**Feature.** Bind data-bs-theme at the application wrapper, persist the preference locally, and build a responsive nav with a keyboard disclosure. Use logical spacing and a real RTL build when testing Arabic.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/shell/shell.html` and `desk/src/styles.scss`

```html
<div [attr.data-bs-theme]="dark() ? 'dark' : 'light'">
  <nav class="navbar navbar-expand-lg bg-body-tertiary" aria-label="Main">
    <a class="navbar-brand me-auto" routerLink="/tickets">Relay Desk</a>
    <button class="btn btn-outline-secondary" (click)="toggle()">Theme</button>
  </nav>
  <router-outlet />
</div>
```

**How it works.** Scoped variables affect descendants. Overlays outside that subtree need the same mode. Use Bootstrap’s RTL distribution or an RTL transform on the theme. Mirror logical start and end while preserving text reading order.

**Run and inspect.** Compare 360 and 1280 px in light and dark. Test the native dialog and an Arabic sample with lang and dir set.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** Controls remain reachable and labels legible. Opening and closing the nav preserves focus. Start and end margins follow the text direction.

**Your turn.** Simulate a denied storage write. Keep the current theme and honor prefers-color-scheme on first visit.

### Day 088 · Overlay, toast, tooltip and plugin ownership

**Week 18** · Bootstrap depth and Angular composition · R1 R6 R8 · [Reading](https://getbootstrap.com/docs/5.3/customize/overview/)

**Feature.** Build an editor dialog, a persistent live region for save status and a dismissible alert. Compare Bootstrap JS on one isolated lab tooltip with Angular-controlled interactions elsewhere.

**Before coding.** In desk install @popperjs/core and compatible @types/bootstrap for this isolated exercise if absent.

**Build in** `desk/src/app/shared/help-tip.ts` and `shell.html`

```ts
const instance = new Tooltip(host, {trigger:'hover focus'});
destroy.onDestroy(() => instance.dispose());
```

**How it works.** In a browser-only afterNextRender callback dynamically import the Bootstrap Tooltip module after checking the installed typings and Popper dependency. Avoid creating after destruction. Let exactly one owner manage a widget’s visibility. Tooltips carry optional help.

**Run and inspect.** Tab to Help, show the tooltip, move focus away and remove the component. Trigger two saves and a failure.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** One tooltip instance is released. Each success is announced once. Failure remains visible until addressed. Essential instructions are always in the page.

**Your turn.** Test Escape and focus return on the dialog. Compare an Angular-controlled offcanvas panel with a native dialog and document focus trapping and scroll behavior.

### Day 089 · Dynamic components and templates

**Week 18** · Bootstrap depth and Angular composition · R1 R6 R8 · [Reading](https://getbootstrap.com/docs/5.3/customize/overview/)

**Feature.** Create a report widget host. Select a known component from a local map of summary and workload views. Pass inputs by name using NgComponentOutlet.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/reports/widget-host.html`

```html
<ng-container *ngComponentOutlet="widget(); inputs: widgetInputs()" />
```

**How it works.** Import NgComponentOutlet. The chosen class controls which view Angular creates. Use a typed allowlist, supply matching input names and handle an unknown key with a default. Never compile server-provided markup.

**Run and inspect.** Switch widgets while recording the old widget’s cleanup. Pass an unknown key.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** Exactly one widget renders at a time. The old view is destroyed. Unknown falls back to summary.

**Your turn.** Repeat with viewContainerRef.createComponent and setInput. Compare programmatic control with a projected template.

### Day 090 · Legacy Angular and migration

**Week 18** · Bootstrap depth and Angular composition · R1 R6 R8 · [Reading](https://getbootstrap.com/docs/5.3/customize/overview/)

**Feature.** Build an isolated NgModule exporting one old-style component with @Input and @Output. Import it from a standalone host. Migrate to input, output and standalone while keeping consumer tests unchanged.

**Build in** `desk/src/app/labs/legacy.ts`

```ts
@Component({standalone:false, selector:'legacy-row',
  template:'<button (click)="picked.emit(id)">{{ id }}</button>'})
export class LegacyRow {
  @Input({required:true}) id!: string;
  @Output() picked = new EventEmitter<string>();
}
```

**How it works.** Declare and export LegacyRow in a small NgModule. Decorator-based bindings coexist with current APIs. Preserve the external binding names. AngularJS scope broadcasting belongs to a different framework.

**Run and inspect.** Run a host click test before and after migrating and compare the emitted R-101 values.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** The same assertion passes for both implementations. No duplicate service or listener remains.

**Your turn.** Explain how to migrate an old global event bus to a typed service. Run npx ng update inside desk to inspect compatibility advice without applying migrations.

**Week 18 demonstration.** Build a reusable, themed, accessible set of controls and migrate a legacy widget. Record the evidence and one part you could rebuild unaided.

### Day 091 · Table tests and test doubles

**Week 19** · Vitest, HTTP tests and Playwright · R1 R2 R3 R4 R5 R6 R9 · [Reading](https://angular.dev/guide/testing)

**Feature.** Cover the transition table with pure unit tests. Inject a fixed clock and a fake id source where appropriate. Check permissions and immutability as well as the happy path.

**Build in** `desk/src/app/queue/transition.spec.ts`

```ts
it.each([
  ['new','take','active'],
  ['active','resolve','resolved'],
  ['resolved','reopen','active']
] as const)('%s accepts %s', (from,action,to) => {
  expect(runAsOwner(from,action,'Fixed cable').status).toBe(to);
});
```

**How it works.** Create runAsOwner around the pure reducer using a valid actor for each starting state. Each row is a separate test case. Cover invalid transitions and refusal codes separately.

**Run and inspect.** Run the suite. Remove the owner check locally, confirm a refusal test fails, then restore it.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** All three valid transitions and each denied case execute. The permission mutation is caught.

**Your turn.** Test an unchanged frozen input and an 80-character title. Explain why a happy path alone misses regressions.

### Day 092 · Component integration and async timing

**Week 19** · Vitest, HTTP tests and Playwright · R1 R2 R3 R4 R5 R6 R9 · [Reading](https://angular.dev/guide/testing)

**Feature.** Test TicketCard with a real input, click its button and assert the output. Use Vitest timer control for the delayed preference or search test in a separate spec.

**Build in** `desk/src/app/queue/ticket-card.spec.ts`

```ts
const f = TestBed.createComponent(TicketCard);
f.componentRef.setInput('ticket', printer);
const seen:string[] = [];
f.componentInstance.taken.subscribe(id => seen.push(id));
await f.whenStable();
f.nativeElement.querySelector('[data-action="take"]').click();
expect(seen).toEqual(['R-101']);
```

**How it works.** setInput exercises the Angular binding path. The DOM click tests wiring. Add a stable data-action or a role query. Restore real timers after fake-clock tests. Use deterministic scheduling for RxJS with TestScheduler.

**Run and inspect.** Run once for new and once for resolved. Advance a scheduler by 249 ms then 1 ms in the debounce test.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** A new ticket emits exactly once. A resolved ticket has no Take action. Debounce emits at 250 ms.

**Your turn.** Mount, unmount and mount the toast listener again. Prove that only one notice appears on save.

### Day 093 · HTTP contracts without a server

**Week 19** · Vitest, HTTP tests and Playwright · R1 R2 R3 R4 R5 R6 R9 · [Reading](https://angular.dev/guide/testing)

**Feature.** Use provideHttpClient with the interceptor before provideHttpClientTesting. Subscribe to a PATCH, inspect the method and quoted header, flush 412, then verify no pending request remains.

**Build in** `desk/src/app/core/tickets-api.spec.ts`

```ts
const request = http.expectOne('/api/tickets/R-101');
expect(request.request.method).toBe('PATCH');
expect(request.request.headers.get('If-Match')).toBe('"1"');
request.flush({code:'stale'}, {status:412,statusText:'Precondition Failed'});
http.verify();
```

**How it works.** Inject HttpTestingController as http. Observe the error with a handled subscription or an awaited rejection. flush delivers a simulated response. verify detects unmatched outstanding requests.

**Run and inspect.** Run with the real server stopped. Check the facade’s draft and latest-row request, flushing that read separately when testing the facade.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** The error remains visible and the draft survives. The client sends no automatic stale PATCH retry.

**Your turn.** Test JSON of the wrong shape and a transport error separately. Assert that unrelated static requests lack the demo actor header.

### Day 094 · Router harness and guard tests

**Week 19** · Vitest, HTTP tests and Playwright · R1 R2 R3 R4 R5 R6 R9 · [Reading](https://angular.dev/guide/testing)

**Feature.** Provide the real routes with fake data and session dependencies. Use RouterTestingHarness to open a deep link and verify the rendered result and destination URL.

**Build in** `desk/src/app/app.routes.spec.ts`

```ts
const harness = await RouterTestingHarness.create();
await harness.navigateByUrl('/tickets/R-101');
expect(harness.routeNativeElement?.textContent).toContain('Printer offline');
```

**How it works.** The harness waits for navigation and exposes the active route. A test through a real outlet catches mismatched parameter names, missing imports and incorrect route order.

**Run and inspect.** Run the direct link, unknown id, canceled draft and forbidden report cases. Change the actor to Leo in the last trial.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Valid details render, missing ids lead to recovery, a canceled edit remains mounted and only Leo sees reports.

**Your turn.** Return an empty observable from a guard in a negative test. Explain why navigation requires a decision value.

### Day 095 · End-to-end flows and traces

**Week 19** · Vitest, HTTP tests and Playwright · R1 R2 R3 R4 R5 R6 R9 · [Reading](https://angular.dev/guide/testing)

**Feature.** Install Playwright in desk and configure baseURL, trace on retry, isolated test data and two pages in one context. Start both local servers. Place tests outside src. Use a fresh API process per mutating scenario. Use a Playwright test callback receiving {page, context}.

**Before coding.** Install the test package first. Configure Playwright for the local Angular URL and a fresh API. Run the final command only after the test and servers are ready.

**Build in** `desk/e2e/queue.spec.ts`

```ts
const other = await context.newPage();
await Promise.all([page.goto('/tickets'), other.goto('/tickets')]);
const row = page.getByRole('article').filter({hasText:'R-101'});
await row.getByRole('button',{name:'Take', exact:true}).click();
await expect(other.getByRole('article').filter({hasText:'R-101'}))
  .toContainText('Active');
```

**How it works.** Use the Playwright test fixture with page and context. Role locators follow the user’s accessible controls. Auto-retrying assertions wait for state. Separate browser contexts are needed for the SSE-only drill.

**Run and inspect.** Use the installation block once, then rerun its final command. Assert the starting New state and wait for the second page’s initial queue before clicking.

```bash
cd desk
npm install -D @playwright/test@latest
npx playwright install chromium
npx playwright test --workers=1 --trace=retain-on-failure
```

**Expect.** Two pages agree after one take. A trace for a deliberate failed assertion points to the exact locator and request.

**Your turn.** Add a separate stale-draft case with an intercepted delay and a keyboard-only create flow. Ensure test isolation on a second full run.

**Week 19 demonstration.** Demonstrate a regression caught at each testing level, with a trace from a two-tab test. Record the evidence and one part you could rebuild unaided.

### Day 096 · Keyboard and screen-reader behavior

**Week 20** · Accessibility, languages and security · R5 R7 R8 · [Reading](https://angular.dev/best-practices/security)

**Feature.** Add a skip link, one page h1, named controls, a persistent announcement region and route-change focus. Associate field errors with controls and keep focus inside a modal.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/shell/shell.html`

```html
<a class="visually-hidden-focusable" href="#main">Skip to content</a>
<main id="main" tabindex="-1"><router-outlet /></main>
<div class="visually-hidden" role="status" aria-atomic="true">{{ notice() }}</div>
```

**How it works.** A status region should exist before text changes. A meaningful focus destination explains route changes. Use router fragment handling or explicit focus to avoid a full reload. Preserve input focus during live refresh.

**Run and inspect.** Use only Tab, Shift+Tab, Enter and Escape to create and resolve a ticket. Repeat with a screen reader when available and record any unverified checks.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** Visible focus is never lost. Save is announced once. Invalid submission focuses the faulty field and modal close returns to the opener.

**Your turn.** Run an automated accessibility scan, then test 200% zoom, reduced motion and 320 px. List problems automation missed.

### Day 097 · Internationalization and plural messages

**Week 20** · Accessibility, languages and security · R5 R7 R8 · [Reading](https://angular.dev/best-practices/security)

**Feature.** Add Angular localization, mark labels and attributes for translation and add an ICU count. Extract, translate into a second locale and configure the locale file in angular.json.

**Build in** `desk/src/app/queue/queue-page.html` and `desk/src/locale`

```html
<h1 i18n="Queue heading@@queueTitle">Queue</h1>
<p i18n>{count, plural, =0 {No tickets} =1 {One ticket} other {{{count}} tickets}}</p>
```

**How it works.** Use a numeric count getter for the ICU variable. Translation IDs stabilize messages. Locale data changes formats, while time zone is a separate choice. Avoid concatenating untranslated fragments.

**Run and inspect.** Follow Setup to add localize. Translate the extracted file, build both locales and inspect each locale’s served URL. Switch fixtures to 0, 1 and 4.

```bash
cd desk
npx ng add @angular/localize@22
npx ng extract-i18n --output-path src/locale
npx ng build --localize
```

**Expect.** Headings and counts follow the selected locale. UTC dates still represent the same moment. Ticket IDs do not change.

**Your turn.** Use a longer translation and an RTL fixture. Check wrapping, focus order and logical margins.

### Day 098 · Safe templates and content policies

**Week 20** · Accessibility, languages and security · R5 R7 R8 · [Reading](https://angular.dev/best-practices/security)

**Feature.** Render a ticket title as text. Keep links restricted to an explicit set of application routes. Document Angular security contexts, CSP and Trusted Types. Start with a report-only policy in a local host.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/queue/ticket-card.html` and `docs/security.md`

```html
<h2>{{ ticket().title }}</h2>
<a [routerLink]="['/tickets', ticket().id]">View details</a>
```

**How it works.** Interpolation encodes text. Direct DOM HTML insertion skips that boundary. Avoid bypassSecurityTrust methods for user input. A production policy needs to allow intended scripts, styles and resource origins through the deployment’s approved configuration.

**Run and inspect.** Create a title containing `<b>Printer</b>`. Inspect the rendered heading and local policy reports. Review dynamic URLs and template construction.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** Angle brackets appear literally. There is no nested b element and the internal detail link still works.

**Your turn.** Remove a forbidden external image source from a test fixture. Record the policy report, fix the source and retest.

### Day 099 · Identity, authorization and session expiry

**Week 20** · Accessibility, languages and security · R5 R7 R8 · [Reading](https://angular.dev/best-practices/security)

**Feature.** Draw the local demo switch and a production same-origin session separately. Handle unauthorized, forbidden and expired states. On logout release channels, requests, drafts and cached data.

**Build in** `desk/src/app/core/session.ts` and `docs/session.md`

```ts
logout() {
  this.live.stop();
  this.store.clear();
  this.cache.clear();
  this.session.set(null);
}
```

**How it works.** The demo header is user-controlled. Production requires a trusted identity verified by the server, per-resource authorization and CSRF protections for cookie-based mutation. Review HttpOnly, Secure, SameSite, XSRF token/header pairing and CORS with the server owner.

**Run and inspect.** As Tess call PATCH directly and via the UI. Expire a fake session during a delayed GET and then sign in as another actor.

```bash
node --test api/api.test.mjs
cd desk
npx ng test --watch=false
```

**Expect.** Writes fail with 403 even without the UI. Unknown identity gets 401. Stale responses cannot repopulate the next actor’s queue.

**Your turn.** Explain how canceling work and checking a session generation prevent a post-logout response from displaying old data.

### Day 100 · Error handling and privacy

**Week 20** · Accessibility, languages and security · R5 R7 R8 · [Reading](https://angular.dev/best-practices/security)

**Feature.** Separate expected form and HTTP failures from an unexpected exception. Register a global ErrorHandler with a redacting reporter, route retry and an accessible fallback.

**Build in** `desk/src/app/core/errors.ts`

```ts
@Injectable()
export class DeskErrors implements ErrorHandler {
  private report = inject(Reporter);
  handleError(_error: unknown) {
    this.report.write({kind:'unexpected', screen:'desk'});
  }
}
```

**How it works.** Register with provide ErrorHandler and useClass DeskErrors. Report an allowlisted diagnostic code, app version and correlation id only. Keep stack traces, ticket text, query terms and credentials out of shared analytics.

**Run and inspect.** Simulate an invalid title, a 503 and an unexpected render error in a local test. Inspect captured reports.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Validation stays inline, a read failure offers retry and an unexpected error records one sanitized incident.

**Your turn.** Have the reporter fail. Prevent recursive reporting, show a recovery path and write a short incident timeline.

**Week 20 demonstration.** Complete a queue flow with a keyboard in two locales and demonstrate server-enforced permissions. Record the evidence and one part you could rebuild unaided.

### Day 101 · Production build and budgets

**Week 21** · Measure and improve performance · R1 R8 R9 · [Reading](https://angular.dev/best-practices/performance)

**Feature.** Measure the initial bundle and lazy chunks before optimization. Inspect the production budgets in angular.json. Choose an initial warning and error limit based on your recorded baseline.

**Build in** `desk/angular.json` and `docs/perf.md`

```json
{"type":"initial","maximumWarning":"500kB","maximumError":"1MB"}
```

**How it works.** These are example thresholds. The initial budget sums initial assets. A lazy chunk still costs the user when requested. Record raw sizes and transfer estimates separately.

**Run and inspect.** Build with stats, note the emitted output path and save measurements. Temporarily lower the error threshold below the measured size.

```bash
cd desk
npx ng build --configuration production --stats-json
```

**Expect.** The build reports initial and lazy sizes. A deliberately tiny error budget fails the build. Restoring a justified threshold passes.

**Your turn.** Remove an unused global asset and repeat under identical options. Record the byte difference without assuming an improvement.

### Day 102 · Deferrable views

**Week 21** · Measure and improve performance · R1 R8 R9 · [Reading](https://angular.dev/best-practices/performance)

**Feature.** Place an expensive standalone report chart behind @defer. Reference the chart only in the deferred block within that file. Add placeholder, loading and error states.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/reports/summary.html`

```html
@defer (on viewport) {
  <app-workload-chart />
} @placeholder {
  <div class="chart-space">Workload preview</div>
} @loading {
  <p role="status">Loading chart…</p>
} @error {
  <p>Chart unavailable</p>
}
```

**How it works.** Angular can split eligible standalone dependencies. A single placeholder gives the viewport observer a target. Reserve height to avoid layout shifts. The main ticket list stays available.

**Run and inspect.** Position the chart below the fold. Disable cache and compare network requests before and after scrolling. Block the lazy request for a fresh session.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** The chart is requested on approach. A blocked chunk shows the error text and leaves the report totals usable.

**Your turn.** Compare interaction-triggered loading and idle prefetch. Identify the cost paid by a user who never opens the chart.

### Day 103 · Large lists and render profiling

**Week 21** · Measure and improve performance · R1 R8 R9 · [Reading](https://angular.dev/best-practices/performance)

**Feature.** Generate a deterministic 10,000-row in-memory fixture in a lab route. Compare naive DOM rendering, stable tracking, 20-row paging and a compatible Angular CDK virtual scrolling viewport.

**Build in** `desk/src/app/labs/large.ts`

```ts
const many = Array.from({length:10000}, (_,i) => ({
  ...printer, id:'R-'+(1000+i), title:'Request '+i
}));
```

**How it works.** Track by stable id to retain rows. Virtual scrolling renders a window and assumes an appropriate item-size strategy. Server paging also limits the data transferred. Install CDK only for the lab after checking peer versions.

**Run and inspect.** Measure live article count, scroll and update time for each variant on the same device. Use Angular DevTools for component work and the browser Performance panel for layout.

```bash
cd desk
npm install @angular/cdk@22
npm start
```

**Expect.** Paging mounts at most 20 rows. A fixed-size virtual window mounts a viewport plus buffer. Record actual timings and memory.

**Your turn.** Double text size and inspect focus and row heights. Document when accessible pagination is safer than fixed height virtualization.

### Day 104 · Images, fonts and motion

**Week 21** · Measure and improve performance · R1 R8 R9 · [Reading](https://angular.dev/best-practices/performance)

**Feature.** Give a local help-page illustration intrinsic dimensions. Import NgOptimizedImage and style a short entry transition for a nonessential status hint. Respect reduced motion.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/help/help.html` and `help.scss`

```html
<img ngSrc="/guide.webp" width="640" height="360" alt="Queue filters above the ticket list">
@if (showHint()) { <p animate.enter="fade-in">Changes saved</p> }
```

**How it works.** Use a local image matching the dimensions or supply your own and adjust them. Reserve its box before load. Use priority only for a likely LCP image. Define a CSS keyframe and disable it for prefers-reduced-motion.

**Run and inspect.** Throttle image loading, emulate reduced motion and compare the Performance layout shift track. Check the content remains understandable without the illustration.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** The reserved box prevents a jump from this image. The hint remains readable even with animation disabled.

**Your turn.** Compare a system font with an optional locally hosted font. Record request count and text movement.

### Day 105 · A measured regression report

**Week 21** · Measure and improve performance · R1 R8 R9 · [Reading](https://angular.dev/best-practices/performance)

**Feature.** Instrument queue actions with performance marks when the request starts and after the updated view renders. Gather comparable samples and separate server delay from rendering work.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/core/timing.ts` and `docs/perf.md`

```ts
performance.mark('queue-start');
// After the matching response has rendered:
performance.mark('queue-painted');
performance.measure('queue-cycle','queue-start','queue-painted');
```

**How it works.** Use unique operation ids for overlapping requests. A render callback measures DOM readiness, not guaranteed physical paint. Collect a browser trace separately. Remove obsolete marks after each trial.

**Run and inspect.** Run 20 warm searches under fixed data, device and throttle. Sort durations and report median and nearest-rank p95 before and after one change.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** A repeatable report states sample size, device, cache state and observed timings. The 19th sorted value is the nearest-rank p95 for 20 samples.

**Your turn.** Introduce a deliberate slow computed lookup in the lab, locate its cost, revert it and keep a regression budget.

**Week 21 demonstration.** Produce a reproducible comparison for bundle size, interactions and large queues. Record the evidence and one part you could rebuild unaided.

### Day 106 · CSR, SSR and prerendering

**Week 22** · Rendering, hydration and offline behavior · R7 R9 R10 · [Reading](https://angular.dev/guide/ssr)

**Feature.** Create a separate rendering experiment using a checkpoint copy of desk. Add matching Angular SSR. Define public help, a public status preview and private ticket routes.

**Before coding.** Use a separate copy of the verified client project. Keep the working teaching app intact.

**Build in** `desk/src/app/app.routes.server.ts`

```ts
export const serverRoutes: ServerRoute[] = [
  {path:'help', renderMode:RenderMode.Prerender},
  {path:'status', renderMode:RenderMode.Server},
  {path:'**', renderMode:RenderMode.Client}
];
```

**How it works.** Prerender creates HTML at build time. Server rendering creates HTML per request. Client rendering defers the application to the browser. Keep account-specific queue content out of shared HTML and caches. Add the corresponding client routes.

**Run and inspect.** After adding SSR apply the routes, build and serve using the generated SSR script displayed by npm run. Request each URL with curl, using the printed port.

```bash
cd desk
npx ng add @angular/ssr@22
npx ng build
npm run
```

**Expect.** Help contains its heading before JavaScript, status renders server content and the ticket route source contains no personal ticket text.

**Your turn.** Try disabling JavaScript on each route. Document which tasks still work and the operational cost of a runtime server.

### Day 107 · Hydration and browser boundaries

**Week 22** · Rendering, hydration and offline behavior · R7 R9 R10 · [Reading](https://angular.dev/guide/ssr)

**Feature.** Inspect the generated hydration provider. Move storage, DOM focus and channel startup into browser-only callbacks. Ensure the server and initial client produce the same markup.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/app.config.ts` and `core/preferences.ts`

```ts
afterNextRender(() => {
  this.preferences.loadFromBrowser();
  this.live.startIfSignedIn();
});
```

**How it works.** Hydration reuses server DOM. Initial differences from time, random ids or browser-specific conditionals can cause mismatches. Keep initialization idempotent and avoid duplicate hydration providers.

**Run and inspect.** Hard reload /status with a cold cache. Inspect hydration diagnostics and network reads. Exercise early interaction with event replay configured in the experiment.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** There are no mismatch warnings. The first page remains stable and an eligible early click is processed once.

**Your turn.** Use a deliberately different timestamp in a test route to reproduce mismatch. Replace it with a deterministic input and verify.

### Day 108 · Transfer cache and data isolation

**Week 22** · Rendering, hydration and offline behavior · R7 R9 R10 · [Reading](https://angular.dev/guide/ssr)

**Feature.** Use a public FAQ endpoint in the SSR experiment. Enable transfer caching only for public reads. Explicitly exclude private requests. Use request-scoped state and inspect serialized HTML.

**Build in** `desk/src/app/core/tickets-api.ts`

```ts
return this.http.get<unknown>('/api/tickets', {transferCache:false});
```

**How it works.** The initial public response may be transferred to avoid a duplicate hydration read. A server singleton or shared cache can accidentally mix users. Keep public and personal data paths distinct.

**Run and inspect.** Configure the SSR host to reach the FAQ fixture. Request help and tickets for two simulated sessions, checking page source and network logs.

```bash
cd desk
npx ng build --configuration production
```

**Expect.** The public FAQ can hydrate without another immediate read. The private queue loads on the client and ticket titles never appear in the server HTML.

**Your turn.** Inspect server globals, cache keys and headers. Explain why transferCache:false alone cannot protect a shared HTML cache.

### Day 109 · Service workers and a fresh build

**Week 22** · Rendering, hydration and offline behavior · R7 R9 R10 · [Reading](https://angular.dev/guide/ssr)

**Feature.** Return to the client-rendered checkpoint in a separate working copy. Add PWA support. Limit caching to the application shell and public assets. Review manifest, registration and ngsw-config.json.

**Before coding.** Use a separate copy of the verified client project. Keep the working teaching app intact.

**Build in** `desk/ngsw-config.json`

```json
{"name":"help-assets","installMode":"lazy","resources":{"files":["/help-media/**"]}}
```

**How it works.** Merge the example only if those assets exist. Avoid overlapping asset groups. Leave /api and the event stream out of dataGroups and navigation fallback. Production output needs a static host, not the development server.

**Run and inspect.** Serve the built browser directory on localhost. Confirm registration in Application → Service Workers, reload once while online, then switch offline and visit /help.

```bash
cd desk
npx ng add @angular/pwa@22
npx ng build --configuration production
npx http-server dist/desk/browser -p 8080 -c-1
```

**Expect.** The precached shell opens. Uncached lazy help content needs a prior visit or explicit prefetch. Private live data has a clear unavailable state.

**Your turn.** Make a second build. Surface an update prompt via SwUpdate, protect drafts before reload and unregister the lab worker at the end.

### Day 110 · Offline, recovery and reconciliation

**Week 22** · Rendering, hydration and offline behavior · R7 R9 R10 · [Reading](https://angular.dev/guide/ssr)

**Feature.** Create an offline branch for the current in-memory editor. Save no sensitive drafts to shared storage. Stop automatic mutation replay and require a fresh read on reconnect.

**Before coding.** Keep node api/api.mjs running in a separate terminal. Use the proxied development URL.

**Build in** `desk/src/app/editor/reconnect.ts`

```ts
const canSave = computed(() =>
  available() && !saving() && !hasConflict() && valid()
);
```

**How it works.** Connectivity is a hint. Confirm service recovery with an authorized read, compare the draft version and let the person choose whether to resubmit. Clearing a hint is separate from committing a write.

**Run and inspect.** Use the proxied application. Open an editor, stop the API or block its requests, edit, then restore access after a second client has changed the same record.

```bash
cd desk
npx ng serve --proxy-config proxy.json
```

**Expect.** The draft remains while the tab stays open. No success is fabricated. Reconnect exposes the conflict and sends no automatic PATCH.

**Your turn.** Close a disposable tab while offline. Document the in-memory loss boundary and design an opt-in retention policy with cleanup.

**Week 22 demonstration.** Serve public help without JavaScript and demonstrate a safe degraded experience for the private queue. Record the evidence and one part you could rebuild unaided.

### Day 111 · Reproducible builds and upgrades

**Week 23** · Delivery, operations and scalable design · R5 R9 R10 · [Reading](https://angular.dev/tools/cli/deployment)

**Feature.** Record the root dependency tree, lockfiles and actual tool versions. Rehearse an update in an isolated copy. Keep CLI, build tools, Angular packages and compiler peers compatible.

**Build in** `docs/versions.md` and `desk/package-lock.json`

```bash
npm ci
npx ng version
npm ls @angular/core @angular/cli typescript rxjs bootstrap
npx ng update
```

**How it works.** npm ci installs the lock in a clean dependency directory. ng update without targets inspects available changes. Compare the compatibility matrix before running any migration. Inspect build output and diff afterward.

**Run and inspect.** Use a disposable copy. Rebuild from the lock before and after an approved compatible patch on that copy. Run unit and browser suites.

```bash
cd desk
npm ci
npx ng version
npm ls @angular/core @angular/cli typescript rxjs bootstrap
npx ng update
npx ng test --watch=false
npx ng build
```

**Expect.** Both installations reproduce their recorded trees or show an explicit incompatibility. Core flows remain verified before adopting a new lock.

**Your turn.** Restore the original lock and manifests together. Explain why forcing peer resolution would hide evidence.

### Day 112 · Continuous integration and quality gates

**Week 23** · Delivery, operations and scalable design · R5 R9 R10 · [Reading](https://angular.dev/tools/cli/deployment)

**Feature.** Write a local CI script and a matching workflow for your chosen runner. Separate restore, API tests, UI tests, production build and browser smoke stages. Configure the runner to start and await fresh local servers.

**Build in** `scripts/check.sh` and `docs/ci.md`

```bash
set -eu
node --test api/api.test.mjs
cd desk
npm ci
npx ng test --watch=false
npx ng build --configuration production
```

**How it works.** A failing command stops this sequence. Use Playwright webServer entries for both processes in a fresh browser stage. Add a compatible linter and formatter as explicit dependencies before referencing their scripts.

**Run and inspect.** Run the shell script from root. Break one test intentionally in the copy, then fix it. Run the browser stage with a reset seed.

```bash
sh scripts/check.sh
cd desk
npx playwright test --workers=1
```

**Expect.** A failing suite prevents packaging. Green runs include a positive test count and one trace-capable browser run.

**Your turn.** Record cache keys tied to the lock, retained failure evidence and a policy for redacting traces. No publishing is required.

### Day 113 · Static hosting, deep links and rollbacks

**Week 23** · Delivery, operations and scalable design · R5 R9 R10 · [Reading](https://angular.dev/tools/cli/deployment)

**Feature.** Create a local reverse proxy serving the client build. Send /api paths to the service, preserve streaming and serve index.html only for application navigation. Store two immutable release directories. Run the API separately in terminal A. Bind this host to 127.0.0.1:4400 and open http://127.0.0.1:4400 in a separate test profile.

**Build in** `ops/local-server.mjs` and `docs/release.md`

```js
if (path.startsWith('/api/')) return proxy(req,res);
if (isKnownAsset(path)) return asset(req,res);
if (isNavigation(req) && !looksLikeAsset(path)) return shell(res);
return missing(res);
```

**How it works.** Generate the helpers using an explicit file manifest and known document routes. A missing script must be a real 404. Cache hashed assets long-term, revalidate the shell and keep old chunks available through a rollback window.

**Run and inspect.** Point the host at release B. Refresh /tickets/R-101, request /missing.js, /api/unknown and the event stream. Switch to A and repeat.

```bash
node ops/local-server.mjs
```

**Expect.** The direct link renders, missing assets and endpoints keep 404 and SSE arrives without buffering. A fresh client can load A after rollback.

**Your turn.** Rehearse a client with an old open tab. Verify backend compatibility across both builds and document the service-worker update path.

### Day 114 · Monitoring and incident response

**Week 23** · Delivery, operations and scalable design · R5 R9 R10 · [Reading](https://angular.dev/tools/cli/deployment)

**Feature.** Instrument the local adapter for read duration, outcome class, retries, disconnects and conflicts. Build a small summary over synthetic events. Keep actor names, text and ids out of aggregate labels.

**Build in** `labs/monitor.mjs` and `docs/incident.md`

```js
const codes = [200,200,412,503,200];
const failures = codes.filter(n => n >= 500).length;
console.log(failures / codes.length, codes.filter(n => n === 412).length);
```

**How it works.** A stale edit is a business conflict. A 503 indicates an unavailable service. Combining them in one error metric can hide the remedy. A small sample demonstrates calculation only.

**Run and inspect.** Run the summary, stop the service during a search and recover. Capture observed times and what the person saw.

```bash
node labs/monitor.mjs
```

**Expect.** The example shows 0.2 and 1. The timeline distinguishes outage, conflict and successful recovery.

**Your turn.** Design an alert based on sustained failures and minimum sample count. Give the on-call engineer a safe reproduction and rollback step.

### Day 115 · HLD and LLD design defense

**Week 23** · Delivery, operations and scalable design · R5 R9 R10 · [Reading](https://angular.dev/tools/cli/deployment)

**Feature.** Replace the single-process assumption on paper. Draw two API instances, a transactional database, a durable outbox, a fan-out relay and client resync. Specify the atomic row update and actor check.

**Build in** `docs/hld.md, docs/lld.md` and `labs/race.mjs`

```sql
UPDATE ticket SET status = 'active', owner = :actor, version = version + 1
WHERE id = :id AND version = :base AND status = 'new'
RETURNING id, version;
```

**How it works.** This is parameterized SQL design for an authorized take inside a transaction. Apply tenant and permission checks before the write. Store the event in the same transaction. Zero rows requires disambiguating stale, missing and invalid state.

**Run and inspect.** Build a small executable two-writer simulation plus a failure after commit and before publish. Walk through one retry with the sequence diagram.

```bash
node labs/race.mjs
node --test api/api.test.mjs
```

**Expect.** One writer wins. The durable outbox can redeliver and the client remains correct for duplicates. A simulation alone cannot prove database isolation.

**Your turn.** Compare a single deployed UI with independently deployed feature frontends. Defend the simpler choice until independent release needs justify complexity.

**Week 23 demonstration.** Rebuild from a clean copy, serve deep links, practice rollback and defend a design change. Record the evidence and one part you could rebuild unaided.

### Day 116 · Independent change request

**Week 24** · Independent capstone and teaching · R1–R10 · [Reading](https://angular.dev/style-guide)

**Feature.** Add an Unassigned saved view without a recipe. Define acceptance cases, URL behavior, counts and access policy before code. For this workflow, unassigned is equivalent to new. Use the existing server filter.

**Build in** `docs/change.md` and `desk/src/app/queue`

```text
Given R-101 and R-104 have no owner
When I open the Unassigned view and take R-101
Then only R-104 remains and the URL survives reload
```

**How it works.** A saved view can map to an existing filter when the invariant holds. Treat its name as a shortcut. Document how the contract would evolve if active tickets could have no owner.

**Run and inspect.** Start with a failing scenario, implement the shortcut and replay it on desktop and mobile. Use a fresh API fixture.

```bash
cd desk
npx playwright test --workers=1
```

**Expect.** Two entries become one without a manual refresh. Back and reload work. Tess can read but cannot take.

**Your turn.** Defend client filtering versus server filtering with 100 pages. Write one test invalidating the shortcut if the invariant changes.

### Day 117 · An independent editor

**Week 24** · Independent capstone and teaching · R1–R10 · [Reading](https://angular.dev/style-guide)

**Feature.** Rebuild a small edit dialog from a blank component using Signal Forms or typed reactive forms. Hide previous examples during the first attempt. Support cancel, whitespace errors and a stale response.

**Build in** `desk/src/app/editor/quick-edit.ts`

```ts
type Draft = {baseVersion:number; original:CreateTicket; proposed:CreateTicket};
```

**How it works.** Separating original and proposed values permits a meaningful diff and cancellation. Keep immutable originals and track the base version independently of incoming notifications.

**Run and inspect.** Edit priority, cancel, reopen and save. Then hold a pending edit while another client changes the title.

```bash
cd desk
npx ng test --watch=false
```

**Expect.** Cancel leaves the canonical record alone. A successful edit increments once. Conflict preserves the local proposal and shows current server data.

**Your turn.** Explain every generated line from memory. Ask Codex to review only after writing the first implementation and tests.

### Day 118 · Failure day and debugging

**Week 24** · Independent capstone and teaching · R1–R10 · [Reading](https://angular.dev/style-guide)

**Feature.** Run a scripted rehearsal covering duplicate events, an unavailable read, rejected create, blocked storage, stale PATCH and an expired actor. Capture one failing test before each fix.

**Build in** `desk/e2e/recovery.spec.ts` and `docs/recovery.md`

```ts
await page.route('**/api/tickets**', route =>
  route.fulfill({status:503, json:{code:'unavailable'}}), {times:1});
```

**How it works.** Install the one-shot route before the relevant request. Disable the service worker in this test context. A transient error may be recovered by the retry policy. Use persistent failure when testing the error panel.

**Run and inspect.** Perform each drill from an isolated seed. Inspect requests, rendered errors and subsequent recovery.

```bash
cd desk
npx playwright test --workers=1
```

**Expect.** No lost draft in the live tab, no false success, no duplicate row and no cross-session stale response. All six recoveries have evidence.

**Your turn.** Give a peer a symptom without the diagnosis. Ask for two hypotheses and an observation that distinguishes them.

### Day 119 · Portfolio demonstration and review

**Week 24** · Independent capstone and teaching · R1–R10 · [Reading](https://angular.dev/style-guide)

**Feature.** Create a ten-minute demonstration script, fresh-start instructions and annotated HLD and LLD. Include trade-offs, test evidence, app screenshots with synthetic data and a short accessibility report. Include a browser smoke test after the script.

**Build in** `README.md` and `docs/demo.md`

```text
00–02  Open the queue and explain ownership.
02–04  Create, search and take a ticket.
04–06  Follow signals, RxJS, tab hints and SSE.
06–08  Reproduce 412 and recover a draft.
08–10  Defend a design choice and show a failing test repaired.
```

**How it works.** A repeatable narrative ties user requirements to files, state changes, network messages and evidence. A clean setup exposes hidden dependencies.

**Run and inspect.** Follow the README in a fresh working copy. Run the CI checks and demonstrate without using the old browser profile.

```bash
sh scripts/check.sh
```

**Expect.** Another person can start the app, find the two diagrams and repeat the same outcomes with no private data.

**Your turn.** Remove one diagram label. Ask a peer to reconstruct it from the code. Improve any ambiguous names or ownership.

### Day 120 · Mastery check and transfer

**Week 24** · Independent capstone and teaching · R1–R10 · [Reading](https://angular.dev/style-guide)

**Feature.** Solve a new problem without a solution prompt. Build a read-only local equipment queue from a fresh fixture. Reuse only stable abstractions, then review using the rubric.

**Build in** `desk/src/app/labs/equipment` and `docs/assessment.md`

```ts
interface Equipment {
  readonly assetId:string;
  readonly label:string;
  readonly condition:'ready'|'repair';
}
```

**How it works.** A different shape tests whether your abstractions really separate data, derived views, UI events and transport. Avoid forcing unrelated concepts into Ticket.

**Run and inspect.** Display three assets, two ready and one under repair. Add a condition filter in the URL, an accessible empty state, a live change and a test. Explain the system in your own words.

```bash
cd desk
npx ng test --watch=false
npx ng build --configuration production
```

**Expect.** The ready count moves from 2 to 1 after a simulated repair event. Reload restores the filter. The original ticket suites stay green.

**Your turn.** Score the rubric. Repeat weak areas after 2, 7 and 30 days, then design an independent application with different failure modes.

**Week 24 demonstration.** Hand the project to a fresh learner and defend both the happy path and a failed concurrent edit. Record the evidence and one part you could rebuild unaided.

## Extra practice

Use these optional workshops after their named prerequisites, outside the 120-day time estimate. Budget 45–90 minutes per workshop. Ask Codex to teach one workshop with the same explain → generate → run → compare → change sequence. Each example is a study excerpt. Keep experiments separate from the assessed core paths.

### A · JavaScript execution order after Day 010

**Feature.** Predict the order in which a submit handler, a resolved promise and a timer will update the page. Create `labs/order.mjs`.

```js
console.log('click');
setTimeout(() => console.log('timer'), 0);
Promise.resolve().then(() => console.log('saved'));
console.log('handler returned');
```

**Run** `node labs/order.mjs`. Expect click, handler returned, saved, timer. Synchronous statements finish before queued promise callbacks. A zero delay still schedules later work. Replace the resolved promise with a real delayed save. Explain why the relative order now depends on readiness. Repeat inside a browser event handler and use a breakpoint to inspect the call stack.

### B · Arrays, loops, destructuring and truthiness after Day 010

**Feature.** Group an export by status in `labs/group.mjs`. Compare an ordinary loop with the Day 008 array methods.

```js
const rows = [{status:'new'}, {status:'new'}, {status:'active'}];
const totals = new Map();
for (const {status} of rows) {
  totals.set(status, (totals.get(status) ?? 0) + 1);
}
console.log([...totals], 0 || 20, 0 ?? 20, '1' === 1);
```

**Run** `node labs/group.mjs`. Expect two new, one active, then 20, 0 and false. Destructuring names a property, a Map keeps keys, and spread produces entries. Logical OR replaces all falsy values. Nullish coalescing preserves zero. Refactor with reduce and use a Set to detect duplicated ids. Add a test for an empty input.

### C · TypeScript overloads and safe lookup after Day 020

**Feature.** Get either one display name or several from a helper in `ts-lab/names.ts`.

```ts
function names(id: string): string;
function names(ids: readonly string[]): string[];
function names(input: string | readonly string[]) {
  return typeof input === 'string' ? input.trim() : input.map(id => id.trim());
}
const one = names(' R-101 ');
const many = names([' R-102 ', ' R-103 ']);
console.log(one, many[0]?.toLowerCase());
```

**Run** from `ts-lab` with `npx tsc -p tsconfig.json && node dist/names.js`. Expect R-101 and r-102. Call signatures relate input type to output type. A single union return would require additional narrowing. Replace the array with [] and explain undefined. Compare overloads with a generic helper and keep the clearer interface.

### D · Declaration files and compiler boundaries after Day 020

**Feature.** Add a typed adapter for a local JavaScript formatter. Compare emitted JavaScript and type declarations in `ts-lab`.

```ts
export type Key = string;
export function formatId(n: number) { return 'R-' + n; }
```

Replace the first line with `export type Key = 'R-101' | 'R-102';` for the constrained variant. In `ts-lab/format.ts` begin with the function, add the type alias and run `npx tsc -p tsconfig.json --declaration` in `ts-lab`. Inspect `dist/format.js` and `dist/format.d.ts`. The type exists only in the declaration output. Add a separate .js file and matching .d.ts declaration, import it and deliberately give the declaration a wrong return type. A runtime assertion exposes the mismatch. Ensure the JavaScript module is copied into the output or use a package boundary. Use `npx tsc --version` in both projects and compare [TypeScript 7’s native compiler](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) with the compiler Angular supports.

### E · Bootstrap navigation patterns after Day 025

**Feature.** Build a two-page queue with breadcrumbs, responsive table, current-page indicator and a disabled Previous button in `web/paging.html`. Link Bootstrap as on Day 021.

```html
<nav aria-label="Queue pages">
  <ul class="pagination">
    <li class="page-item"><button class="page-link" disabled>Previous</button></li>
    <li class="page-item active"><button class="page-link" aria-current="page">1</button></li>
    <li class="page-item"><button class="page-link">2</button></li>
  </ul>
</nav>
```

**Run** by opening the page. Generate the remaining local JS to show two fixture rows at a time and handle clicks. Expect R-101 and R-102 first, R-103 and R-104 next. Keep only one aria-current. Try empty results, the last page and a page shrinking after filtering. Rebuild with RouterLink after Day 052. See [Bootstrap pagination](https://getbootstrap.com/docs/5.3/components/pagination/).

### F · Bootstrap components and interactions after Day 025

**Feature.** Create `web/help.html` with a static help accordion, dropdown of example categories, tabbed help, dismissible alert and a manually operated image carousel. Use the local Bootstrap bundle with Popper on this isolated non-Angular page. Give every target a unique id and retain text alternatives.

```html
<button class="btn btn-outline-primary" type="button" data-bs-toggle="collapse"
  data-bs-target="#faq" aria-expanded="false" aria-controls="faq">How do I take a ticket?</button>
<div class="collapse" id="faq"><p>Choose Take on a new ticket.</p></div>
<script src="./node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"></script>
```

**Run** by opening the HTML and testing Enter, Escape and focus order. Expect the disclosure’s aria-expanded to follow visibility. Generate adjacent controls from the [component documentation](https://getbootstrap.com/docs/5.3/components/accordion/). Leave the carousel paused. Add a popover for optional metadata, then remove it and dispose its instance. Compare this ownership model with Angular state and native controls on Day 088.

### G · Responsive utility audit after Day 025

**Feature.** Build a loading state, labeled progress indicator, responsive image, input group and floating label in `web/progress.html`. Use responsive alignment, visibility, spacing, overflow and display utilities.

```html
<div class="progress" role="progressbar" aria-label="Tickets loaded"
     aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width:50%">2 of 4</div>
</div>
```

**Run** the file at widths 360, 576, 768, 992, 1200 and 1400 px. Change both the text and aria-valuenow to match four of four. Replace unknown-length progress with a spinner and live text. Test visually hidden labels and missing images. A placeholder must disappear on empty and error as well as success. See [Bootstrap helpers](https://getbootstrap.com/docs/5.3/helpers/visually-hidden/).

### H · Structural directives and local context after Day 035

**Feature.** In `desk/src/app/labs/if-lead.ts` create a structural practice directive that owns an embedded view. Use it on a reports link. Keep the actual role check at the API.

```ts
private readonly template = inject(TemplateRef<unknown>);
private readonly views = inject(ViewContainerRef);
@Input() set ifLead(show:boolean) {
  this.views.clear();
  if (show) this.views.createEmbeddedView(this.template);
}
```

**Run** from `desk` with `npm start`. Bind `*ifLead="isLead()"` in the lab. Toggle several times. Expect zero or one link, never duplicates. Expand the shorthand into ng-template, then compare with @if. Add a test for focus after a role change. Use [structural directives](https://angular.dev/guide/directives/structural-directives) to study template context guards.

### I · Styles, encapsulation and host bindings after Day 040

**Feature.** Build two cards in `desk/src/app/labs/style-probe.ts` and compare Angular’s emulated style scoping with Shadow DOM.

```ts
@Component({
  selector: 'app-scope-probe',
  encapsulation: ViewEncapsulation.ShadowDom,
  template: '<button class="btn btn-primary">Inspect me</button>',
  styles: ['button { border-radius: var(--ticket-radius, 8px) }']
})
export class ScopeProbe {}
```

**Run** `npm start` in `desk`. Import the probe and an emulated counterpart. Inspect each button’s computed CSS. Ordinary global Bootstrap selectors do not cross into a shadow tree. Inherited custom properties can still reach the button. Set a host variable, then compare with an explicit component stylesheet. Explain why disabling all encapsulation affects unrelated views.

### J · Dependency injection resolution after Day 040

**Feature.** Give each queue panel its own filter while allowing a small control to look up its parent’s default. Add a provider probe under `desk/src/app/labs`.

```ts
readonly local = inject(FilterState, {self:true, optional:true});
readonly inherited = inject(FilterState, {skipSelf:true, optional:true});
```

**Run** `npm start` inside `desk` after providing FilterState on a parent and one child. Set two different filter strings. Expect the first lookup to find only the current provider and the second to start at the parent. Remove the child provider and observe null locally. Compare useExisting with useClass and test identity with strict equality. See [Angular dependency providers](https://angular.dev/guide/di/defining-dependency-providers).

### K · RxJS virtual time and backpressure after Day 050

**Feature.** Prove that an obsolete search subscription is canceled before it emits. Create a TestScheduler spec under `desk/src/app/labs`. Import TestScheduler from rxjs/testing and switchMap from rxjs.

```ts
const scheduler = new TestScheduler((a,b) => expect(a).toEqual(b));
scheduler.run(({cold, expectObservable}) => {
  const terms = cold('a-b----|');
  const results = terms.pipe(switchMap(x => cold('---x|', {x})));
  expectObservable(results).toBe('-----b-|');
});
```

**Run** `npx ng test --watch=false` inside `desk`. The first inner value due at frame 3 is canceled at frame 2. The second emits at frame 5 and the output completes at 7. Change switchMap to mergeMap and predict the extra emission. Compare throttleTime, auditTime and debounceTime with a continuous stream and a quiet gap.

### L · Multi-step forms and custom values after Day 065

**Feature.** Split create into Details, Review and Submit. In `desk/src/app/labs/wizard.ts` keep a single parent draft and draft-specific confirmation. Prototype a custom Signal Forms priority control using a model and the supported [custom control interface](https://angular.dev/guide/forms/signals/custom-controls).

```ts
readonly value = model<Priority>('normal');
readonly disabled = input(false);
chooseHigh() { if (!this.disabled()) this.value.set('high'); }
```

**Run** `npm start` in `desk`. Bind [formField] to the custom control and compare native radio behavior. Invalid Details cannot advance. Back preserves title, changing a value invalidates previous confirmation and only the final step can submit. Test a direct link to step three and a recorded server error.

### M · HTTP progress and binary responses after Day 075

**Feature.** Use an isolated local fake endpoint or HttpTestingController. Practice a CSV Blob download and a synthetic upload progress bar without adding file storage to Relay Desk.

```ts
const body = new FormData();
body.append('sample', new Blob(['demo']), 'example.txt');
const events = http.post('/lab/echo', body, {
  observe:'events', reportUploadProgress:true
});
```

**Run** `npx ng test --watch=false` in `desk` after configuring `provideHttpClient(withXhr())` before the HTTP test provider in the isolated spec. Subscribe and simulate an HttpEventType.UploadProgress with 5 of 10 bytes. Expect 50%, then a final response. An unknown total should show indeterminate progress. For download use responseType blob and revoke any created object URL. Angular’s [default fetch transport](https://angular.dev/guide/http/making-requests) cannot supply upload progress. Do not change the main app transport for this drill.

### N · Public library boundaries after Day 090

**Feature.** Move a small status label into a local library on a checkpoint copy. Keep its input a narrow presentation type. Put no session or store dependency inside it.

```bash
cd desk
npx ng generate library relay-ui
npx ng build relay-ui
npx ng build desk
```

Export the standalone label in the library’s public-api.ts between generation and build. Import it by the package name in the app. Expect the queue to compile and render the same labels. Remove the public export and prove that the build rejects the missing symbol. Restore it, inspect the generated peer dependencies and explain why a shared component should not include a second framework runtime. Use the [Angular library guide](https://angular.dev/tools/libraries/creating-libraries).

### O · Worker boundaries after Day 105

**Feature.** Generate a browser worker in a lab copy with `npx ng generate web-worker labs/counts` from `desk`. Move an expensive aggregation over synthetic rows off the UI thread. Keep a synchronous fallback and guard browser-only initialization.

```ts
const worker = new Worker(new URL('./counts.worker', import.meta.url));
worker.postMessage({requestId:1, rows});
destroy.onDestroy(() => worker.terminate());
```

**Run** `npm start` in `desk`. Have the worker return requestId and totals. Accept only the latest request. Compare results with a direct calculation over the same 10,000 rows. Record interaction latency and message copying overhead. For a small list the simpler main-thread function may win.

### P · Version migration rehearsal after Day 111

**Feature.** Compare the locked stable UI to a disposable trial upgrade. Record an explicit compatibility matrix for framework, compiler, component styles, Node and tests.

```bash
cd desk
npx ng version
npm outdated
npx ng update
```

**Run** these read-only checks in the copy. npm outdated may return a nonzero code when newer releases exist. Read [Angular’s update guide](https://angular.dev/update-guide), check the stable Bootstrap release and compile one form and one layout before widening the change. Expect a written choice for each dependency and a test or peer requirement supporting it. Keep experimental pre-release work separate. Verify that restoring the manifests and lock, then running npm ci, reproduces the earlier build.

## Assessment

### Milestones and recovery work

| After | Independent demonstration | If it fails, repeat |
| --- | --- | --- |
| 010 | Build a page, submit safely, simulate a failed asynchronous save and recover. | Days 003, 007, 009–010 |
| 020 | Model a ticket without any, narrow unknown input and prove one impossible type and one runtime refusal. | Days 013–016 and 019–020 |
| 030 | Build a responsive Angular queue with a working test. Explain what the CLI compiled. | Days 022, 026–030 |
| 045 | Change a row, derive counts, handle an empty selection and cancel a slow preview. | Days 036 and 040–045 |
| 055 | Distinguish a current value from a transient event, cancel an older search and restore a URL. | Days 047–050 and 052 |
| 065 | Demonstrate the same valid and invalid inputs through two typed form systems. | Days 057–065 |
| 080 | Run a stale edit with two clients, recover a missed notification and explain each scope of communication. | Days 069–080 |
| 095 | Defend an overlay rollback and show automated unit, integration and browser evidence. | Days 081–084 and 091–095 |
| 110 | Complete a keyboard workflow, explain identity boundaries, measure rendering and show offline behavior. | Days 096–110 |
| 120 | Hand over a working build, explain both designs, recover from an incident and independently build a second domain. | Days 111–120 and any earlier failed gate |

### Rubric for a mentor or self-assessment

Use five levels per row. **0** has no evidence. **1** follows a recipe with help. **2** runs and explains the happy path. **3** independently implements it, tests failure and explains a trade-off. **4** transfers the idea to a different problem and can teach it. Multiply each row’s maximum by the level divided by four. Record the example used to justify each score.

| Evidence | Maximum |
| --- | ---: |
| Semantic HTML, modern CSS, JavaScript events and async reasoning | 10 |
| TypeScript design, strict compiler, runtime boundaries and type tests | 12 |
| Bootstrap responsiveness, theming and keyboard usability | 10 |
| Angular composition, DI, lifecycle, routing and templates | 14 |
| Signals, RxJS, multi-tab and server event correctness | 14 |
| Forms, validation, HTTP, permission and concurrency behavior | 12 |
| Unit, integration and end-to-end tests with reproducible failures | 10 |
| Accessibility, privacy, performance, delivery and recovery | 8 |
| HLD, LLD, trade-offs and independent application | 10 |
| **Total** | **100** |

**Suggested readiness gate.** Aim for 85/100, no category below 3, a working independent exercise and successful permission, stale-write and keyboard demonstrations. A score is feedback. Revisit weak skills using a fresh problem after two days, a week and a month. Mastery requires independent work beyond finishing this syllabus.

### Short oral exam and answer checks

1. **Why can a typed HTTP call still break at runtime?** Type arguments are erased. Validate the returned shape, including nested fields and business constraints.
2. **Why might two headers show different counts?** Look for multiple injectors, a mutated array, filter-local counts or an obsolete response. Prove one cause by observing instances and inputs.
3. **Why does a late toast listener see nothing?** A plain Subject has no replay. A current count belongs in a signal or current-value stream.
4. **Why is switchMap a good search default and a risky save default?** Unsubscribing prevents obsolete results from reaching the subscriber. A submitted write can still commit on the server.
5. **Why keep the original version in a dirty editor?** Using the newest received version for an old draft would hide the conflict.
6. **Why can a page contain one row and show two new?** Page items are filtered and paginated. The aggregate describes the entire authorized queue.
7. **What survives a restart?** The reference API loses rows, keys and revisions. The learning log, source and locks remain on disk. A production design needs durable storage.
8. **Why can a browser test pass while the system is insecure?** A hidden control or redirect says little about server checks. Verify permission at each data endpoint and stream.
9. **What changes if SSE arrives before the PATCH response?** Deduplicate state by version, process the local acknowledgment once per command and reconcile from the API.
10. **Why prerender help and client-render tickets?** Public help is reusable. Account-specific information needs an isolation strategy. Defend different choices if the requirements change.

### Reference shelf

Follow the link in each week for the primary topic. For deeper review see [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html), [TS configuration](https://www.typescriptlang.org/tsconfig/), [Bootstrap breakpoints](https://getbootstrap.com/docs/5.3/layout/breakpoints/), [Bootstrap accessibility](https://getbootstrap.com/docs/5.3/getting-started/accessibility/), [Angular control flow](https://angular.dev/guide/templates/control-flow), [linkedSignal](https://angular.dev/guide/signals/linked-signal), [Signal Forms comparison](https://angular.dev/guide/forms/signals/comparison), [HTTP tests](https://angular.dev/guide/http/testing), [Angular deferred views](https://angular.dev/guide/templates/defer), [Angular service workers](https://angular.dev/ecosystem/service-workers/getting-started), [Angular localization](https://angular.dev/guide/i18n), [RxJS subjects](https://rxjs.dev/guide/subject), [Playwright assertions](https://playwright.dev/docs/test-assertions) and [If-Match](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match).

## Reference API

This optional solution is included so the Markdown works by itself. For the strongest learning experience, implement each Day 066–070 handler first and compare it afterwards. For a frontend-first class, create the two files below in `api/` to use the local backend immediately. Both use only Node built-ins. Run from the root.

```bash
node --test api/api.test.mjs
node api/api.mjs
```

Expect four passing tests and a listening message. Open `http://127.0.0.1:4300/api/tickets` to see the seed. Stop with Ctrl+C. Test servers start on temporary loopback ports with fresh data. **Educational limits** include a spoofable persona header, one shared synthetic queue, unbounded in-memory replay entries for a short session, no durable storage, no historical stream replay, and no production authentication. Keep this server on your computer. Reset it between labs.


### api/api.mjs

```js
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';

const people = {Mira:'agent', Leo:'lead', Tess:'viewer'};
const statuses = ['new','active','resolved'];
const initial = [
  ['Printer offline','high','new',null],
  ['VPN disconnects','normal','active','Mira'],
  ['Monitor flickers','normal','resolved','Leo'],
  ['Wi-Fi drops','high','new',null]
];
const clean = x => typeof x === 'string' ? x.trim() : '';
const reject = (status,code) => { throw Object.assign(new Error(code),{status,code}); };
function fields(body) {
  const title = clean(body.title), priority = body.priority;
  if (title.length < 5 || title.length > 80 || !['normal','high'].includes(priority))
    reject(422,'invalid_fields');
  if (!Array.isArray(body.tags) || body.tags.length > 3) reject(422,'invalid_tags');
  const tags = body.tags.map(tag => clean(tag).toLowerCase());
  if (tags.some(tag => !tag || tag.length > 20) || new Set(tags).size !== tags.length)
    reject(422,'invalid_tags');
  return {title,priority,tags};
}
async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    if ((size += chunk.length) > 16384) reject(413,'too_large');
    chunks.push(chunk);
  }
  let value;
  try { value = JSON.parse(Buffer.concat(chunks).toString()); }
  catch { reject(400,'invalid_json'); }
  if (!value || typeof value !== 'object' || Array.isArray(value)) reject(400,'object_required');
  return value;
}
export function makeServer() {
  let rev = 0, nextId = 105;
  const rows = initial.map(([title,priority,status,owner],i) => ({
    id:'R-'+(101+i),title,priority,status,owner,version:1,tags:[],
    note: i === 2 ? 'Replaced cable' : null,
    createdAt:new Date(Date.UTC(2026,0,5,9,i*5)).toISOString()
  }));
  const requests = new Map(), streams = new Set();
  function notify(t) {
    const hint = {id:t.id,version:t.version,rev:++rev};
    for (const stream of streams)
      stream.write('id: '+rev+'\ndata: '+JSON.stringify(hint)+'\n\n');
  }
  return createServer(async (req,res) => {
    const send = (status,value,extra={}) => {
      res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store',...extra});
      res.end(JSON.stringify(value));
    };
    try {
      const {pathname:path, searchParams:p} = new URL(req.url,'http://localhost');
      const method = req.method, actor = req.headers['x-demo-user'] ?? 'Mira';
      if (!Object.hasOwn(people,actor)) reject(401,'unknown_user');
      const role = people[actor];
      const counts = () => Object.fromEntries(statuses.map(s => [s,rows.filter(t=>t.status===s).length]));
      if (method === 'GET' && path === '/api/events') {
        res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'});
        res.write('retry: 2000\n: connected\n\n');
        streams.add(res);
        const keepAlive = setInterval(() => res.write(': heartbeat\n\n'),15000);
        res.on('close',() => {clearInterval(keepAlive); streams.delete(res);});
        return;
      }
      if (method === 'GET' && path === '/api/reports') {
        if (role !== 'lead') reject(403,'lead_only');
        return send(200,{counts:counts(),rev});
      }
      const list = path === '/api/tickets';
      const id = path.match(/^\/api\/tickets\/(R-\d+)$/)?.[1];
      if (!list && !id) reject(404,'not_found');
      if (method === 'GET' && list) {
        const q = clean(p.get('q')).toLowerCase(), status = p.get('status') || 'all';
        const page = Number(p.get('page') ?? 1), size = Number(p.get('size') ?? 20);
        if (!['all',...statuses].includes(status) || !Number.isSafeInteger(page) || page < 1 ||
            !Number.isSafeInteger(size) || size < 1 || size > 100) reject(400,'bad_query');
        const visible = rows.filter(t => t.title.toLowerCase().includes(q) &&
          (status === 'all' || t.status === status));
        const start = (page-1)*size;
        return send(200,{items:visible.slice(start,start+size),total:visible.length,counts:counts(),rev});
      }
      if (method === 'GET') {
        const row = rows.find(t => t.id === id);
        if (!row) reject(404,'not_found');
        return send(200,row,{ETag:'"'+row.version+'"'});
      }
      if (!(list ? method === 'POST' : method === 'PATCH')) reject(405,'method');
      if (role === 'viewer') reject(403,'read_only');
      const input = await readBody(req);
      // After the last await the check and replacement run together in this process.
      if (list) {
        const key = clean(req.headers['idempotency-key']);
        if (!key || key.length > 128) reject(400,'key_required');
        const body = fields(input), hash = JSON.stringify(body), index = actor+'/'+key;
        const prior = requests.get(index);
        if (prior) {
          if (prior.hash !== hash) reject(409,'key_reused');
          return send(200,prior.row,{ETag:'"1"'});
        }
        const row = {...body,id:'R-'+nextId++,version:1,status:'new',owner:null,
          note:null,createdAt:new Date().toISOString()};
        rows.push(row);
        requests.set(index,{hash,row});
        notify(row);
        return send(201,row,{ETag:'"1"',Location:'/api/tickets/'+row.id});
      }
      const i = rows.findIndex(t => t.id === id), old = rows[i];
      if (!old) reject(404,'not_found');
      if (!req.headers['if-match']) reject(428,'version_required');
      if (req.headers['if-match'] !== '"'+old.version+'"') reject(412,'stale');
      const row = {...old,version:old.version+1};
      const allowed = role === 'lead' || old.owner === actor;
      switch (input.action) {
        case 'take':
          if (old.status !== 'new') reject(409,'transition');
          row.status = 'active'; row.owner = actor; break;
        case 'resolve':
          if (old.status !== 'active') reject(409,'transition');
          if (!allowed) reject(403,'owner_only');
          row.note = clean(input.note);
          if (row.note.length < 5 || row.note.length > 240) reject(422,'invalid_note');
          row.status = 'resolved'; break;
        case 'reopen':
          if (old.status !== 'resolved') reject(409,'transition');
          if (!allowed) reject(403,'owner_only');
          row.status = 'active'; row.note = null; break;
        case 'edit':
          if (old.status === 'resolved') reject(409,'transition');
          if (old.status !== 'new' && !allowed) reject(403,'owner_only');
          Object.assign(row,fields(input)); break;
        default: reject(422,'unknown_action');
      }
      rows[i] = row;
      notify(row);
      send(200,row,{ETag:'"'+row.version+'"'});
    } catch (e) {
      send(e.status ?? 500,{code:e.status ? e.code : 'internal'});
    }
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  makeServer().listen(4300,'127.0.0.1',()=>console.log('Relay API on http://127.0.0.1:4300/api/tickets'));
```

### api/api.test.mjs

```js
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeServer} from './api.mjs';

async function start(t) {
  const server = makeServer();
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  t.after(() => {server.closeAllConnections(); server.close();});
  const url = 'http://127.0.0.1:'+server.address().port+'/api/';
  return async (path='tickets',method='GET',body,headers={}) => {
    const r = await fetch(url+path,{method,headers:{'Content-Type':'application/json',...headers},
      body:JSON.stringify(body),signal:AbortSignal.timeout(4000)});
    if (path === 'events') return r.body.getReader();
    return {status:r.status, tag:r.headers.get('etag'), body:await r.json()};
  };
}
test('queue, filter, paging and errors', async t => {
  const call = await start(t);
  const all = (await call()).body;
  assert.deepEqual(all.counts,{new:2,active:1,resolved:1});
  assert.equal(all.total,4);
  assert.equal((await call('tickets?q=vpN')).body.items[0].id,'R-102');
  assert.equal((await call('tickets?size=1&page=2')).body.items[0].id,'R-102');
  assert.equal((await call('tickets?size=0')).status,400);
  assert.equal((await call('tickets/R-999')).status,404);
  assert.equal((await call('tickets/R-101')).tag,'"1"');
});
test('simulated permissions',async t=>{
  const call=await start(t);
  assert.equal((await call('reports')).status,403);
  assert.equal((await call('reports','GET',undefined,{'X-Demo-User':'Leo'})).status,200);
  assert.equal((await call('tickets','GET',undefined,{'X-Demo-User':'??'})).status,401);
  assert.equal((await call('tickets','POST',{}, {'X-Demo-User':'Tess'})).status,403);
  assert.equal((await call('tickets/R-103','PATCH',{action:'reopen'},{'If-Match':'"1"'})).status,403);
});
test('create validates, deduplicates and broadcasts once',async t=>{
  const call=await start(t), reader=await call('events'), decoder=new TextDecoder();
  const input={title:' Paper jam ',priority:'normal',tags:[' Print ']};
  const create=body=>call('tickets','POST', body,{'Idempotency-Key':'one'});
  assert.equal((await create({...input,title:'   '})).status,422);
  assert.equal((await create({...input,tags:['Hi','hi']})).status,422);
  const a=await create(input), b=await create(input);
  assert.equal(a.status,201); assert.equal(b.status,200);
  assert.equal(a.body.id,'R-105'); assert.deepEqual(a.body,b.body);
  assert.deepEqual(a.body.tags,['print']); assert.equal(a.body.title,'Paper jam');
  assert.equal((await create({...input,title:'Another'})).status,409);
  let stream='';
  while (!stream.includes('data: ')) {
    const {done,value}=await reader.read();
    assert.equal(done,false);
    stream+=decoder.decode(value);
  }
  assert.match(stream,/data: {"id":"R-105","version":1,"rev":1}/);
  await reader.cancel();
  assert.equal((await call()).body.rev,1);
});
test('two writers, one winner, version checks and recovery',async t=>{
  const call=await start(t);
  const change=(v,action,note)=>call('tickets/R-101','PATCH',{action,note},{'If-Match':'"'+v+'"'});
  assert.equal((await call('tickets/R-101','PATCH',{action:'take'})).status,428);
  const pair=await Promise.all([change(1,'take'),change(1,'take')]);
  assert.deepEqual(pair.map(x=>x.status).sort(),[200,412]);
  assert.equal((await change(2,'take')).status,409);
  assert.equal((await change(2,'resolve','  ')).status,422);
  assert.equal((await change(2,'resolve','Replaced cable')).tag,'"3"');
  assert.equal((await change(3,'reopen')).body.note,null);
  const edit=await call('tickets/R-101','PATCH',{action:'edit',title:'Updated title',priority:'high',
    tags:[],owner:'Leo',version:75},{'If-Match':'"4"'});
  assert.equal(edit.body.version,5); assert.equal(edit.body.owner,'Mira');
  assert.equal((await call()).body.rev,4);
});
```
