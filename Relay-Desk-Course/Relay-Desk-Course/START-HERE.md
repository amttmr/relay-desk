# Relay Desk · Start here

**For a beginner**, open `Relay-Desk.html` in a browser, choose **How to begin**, and read **Day 001**. The page works offline. The interactive ticket queue and second tab are simulations. Try taking a ticket and watch the counts. Reload to restore the sample data. Your local lesson checkmarks can be exported separately. Use the learning log for work you actually ran.

**For Codex**, copy `ANGULAR-MASTERY.md` into a new, empty course folder and open that folder in Codex. The Markdown book alone contains the instructions, syllabus, designs, examples and API solution. Send this message.

```text
Read Start here and Codex handoff in ANGULAR-MASTERY.md.
I am a beginner. Teach Day 001 only. First explain the feature and expected result.
Generate the complete working file, explain it, help me run it, and compare
the result with the prediction. Give me one change to try, record our evidence
in LEARNING_LOG.md and pause before Day 002.
```

**For a mentor**, work through one lesson per session. Ask the learner to explain a changed input before suggesting a fix. Use the weekly demonstrations and the assessment rubric. The 16 optional workshops can be added after their prerequisites.

## Reference files

These files are worked examples. Use a separate folder for the learner’s own application. The course builds the main Angular application gradually. The exercises include code excerpts for Codex to integrate and selected complete reference files.

| Folder or file | How to use it |
| --- | --- |
| `LEARNING_LOG.template.md` | Optional starter for a personal LEARNING_LOG.md. Add one entry per lesson. |
| `reference/web/index.html` | Open directly for Day 001. Run the three .mjs programs with Node on Days 006–008. |
| `reference/ts-lab` | Standalone Days 011–020. From this folder run `npm install` and `npx tsc -p tsconfig.json`, then for example `node dist/d11.js`. Installing packages requires network access. |
| `reference/angular` | The first App component, shared domain types and a separate BroadcastLab example. Use them inside the CLI project described in Setup. Integration instructions are in the low-level design. |
| `reference/api` | Node-only sample API and its tests from Days 066–070. The service uses ephemeral sample data and simulated permissions. |
| `reference/labs` | Small runnable examples for scheduling, grouping, workload modeling and incident counts. From the extracted root try `node reference/labs/order.mjs`. |

## Try the API

From this extracted folder after installing a compatible Node version, run the following commands.

```bash
node --test reference/api/api.test.mjs
node reference/api/api.mjs
```

Expect four tests to pass. Open `http://127.0.0.1:4300/api/tickets`. Stop with Ctrl+C. This reference server deliberately resets on restart and does not implement real authentication.

## Verification scope

The guide was exercised offline in Chrome at desktop and phone widths. The API suite passed using local Node 26.0.0. The ten TypeScript programs compiled and ran in a compatibility check using TypeScript 5.9.3. Registry certificate errors prevented a fresh installation of the target compilers and Angular CLI in the authoring environment. Follow the version checks in the course before starting the framework labs. The course gives expected results throughout. Run the exercises and record observed results as you implement them.

