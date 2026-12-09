# RoadDesk Academy

Fleet Operations Training: six departments (Maintenance & Safety After-Hours,
Maintenance, Safety & Compliance, After-Hours, Operations & Dispatch, Security),
each with Beginner, Advanced and Expert levels. First-time visitors land on a
welcome page (`#/welcome`, `src/05zzz-welcome.js`) with a free demo lesson.
It is a static, framework-free web app
(HTML, CSS and vanilla JavaScript) with optional sign-in (Google, or email and password) through
Supabase to sync progress and keep a profile. Hosted on Vercel: https://mcfleet-mu.vercel.app

## Project layout

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css`, `sw.js`, `manifest.webmanifest` | The app shell, styles, offline service worker and PWA manifest |
| `theme.js` | Applies the saved light/dark theme (and reduced-motion choice) before first paint (a file, not inline, so the CSP needs no script hashes) |
| `vercel.json` | Security headers for Vercel: Content-Security-Policy, nosniff, frame and referrer policy. A new third-party script, image or API host must be added to the CSP here |
| `script.js` | **Built file — do not edit.** Generated from `src/`: engine, views and the track outline |
| `content/` | **Built files — do not edit.** Lesson text per track, loaded when a page needs it |
| `src/` | Source modules in file-name order. `01`–`03k` build the lessons (run at build time and split into `content/`); the rest are data, views and the engine |
| `img/library/` | Locally stored Visual Library photos (Wikimedia Commons, credited in the app) |
| `fonts/` | IBM Plex (SIL Open Font License, `fonts/OFL.txt`), Latin subset plus Sans Cyrillic (for Macedonian names), self-hosted |
| `supabase/` | SQL migrations for the cloud-sync database (progress, groups, certificates, assignments, avatars, question attempts, screenshots, escalation matrix), run in number order; `supabase/tests/access.sql` tests the access rules |
| `tools/` | Build and check scripts (no dependencies, Node 22+) |
| `.github/workflows/` | `ci.yml` runs the build, checks, sweep and feature tests on every push; `deploy-check.yml` waits for the live site to serve the release just built and fails if Vercel didn't deploy it within 15 minutes; `supabase-keepalive.yml` queries the database every 3 days so the free Supabase project doesn't pause |

## Commands

```bash
node tools/build.mjs    # build script.js from src/ and syntax-check it
node tools/check.mjs    # content checks: answers, exercises, links, images, references, screen-guide help links
node tools/sweep.mjs    # every route at 375/768/1366 px: layout, headings, accessibility, contrast (needs Edge or Chrome)
node tools/perf.mjs     # first-visit timing on a throttled phone (slow 4G, 4x CPU); optional: runs, start route
node tools/update-test.mjs  # new release: open page offers a reload, new cache used
node tools/trainer-test.mjs # signed-in screens (groups, assignments, CSV) with a fake Supabase
node tools/profile-test.mjs # dashboard and profile signed in: details, picture upload, email/password change, preferences, reset
node tools/review-test.mjs  # spaced review schedule (1, 3, 7 days) with a simulated clock
node tools/sims-test.mjs    # every simulation (maintenance, operations, security) grades right and wrong answers
node tools/dept-test.mjs    # department filters, achievements, escalation matrix, loads and security boards, ops/security calculators and reference, library security items, screen guides
node tools/items-test.mjs   # question analysis (difficulty, separation, option picks) and before/after scores
node tools/desk-test.mjs    # Desk Tools: drafts on this device only (7-day expiry, Clear), call intake note and safety prompts, message builder, converter and time zones, VIN check digit, phone layout
node tools/reviewer-pack.mjs [out.pdf]  # printable pack for a working coordinator to review 7 rebuilt tasks (needs Edge or Chrome)
node tools/reviewer-pack.mjs --dept operations   # or --dept security, or --track secadvanced: one task per lesson
node tools/merge-test.mjs   # two-device sync: newest change wins, removals and resets stick
node tools/split-test.mjs   # on-demand lesson text: every page renders as with one bundle; offline works
node tools/qr-test.mjs      # certificate QR codes decode correctly (needs Python + opencv-python)
```

The academy has three departments: Maintenance, Operations and Security.
Samsara and Fleetio are platform pages under Software & Platforms (they had
their own three-level academies until December 2026; old course links now open
the platform page). Their pages add a "Best practices" section: habits, what you
can usually do versus what to escalate, their rows from the Escalation Matrix,
and their screen guides.

Samsara and Fleetio pages show no screenshots. Each software screen is a
text "screen guide" (`src/05u-academy-extras.js`): what the screen is for, in
plain words with no invented button or menu names, and a link to the vendor's
own help article. `tools/check.mjs` fails if a guide has no text or no link on
kb.samsara.com / help.fleetio.com. A trainer may optionally add a redacted
screen for their group; it then replaces the guide for that group only.

Desk Tools (`src/05zz2-desk-tools.js`, `#/tools`) are job aids for live work in
every department. Each tool registers with `registerDeskTool()`; the page and
its nav link stay hidden until at least one exists. What is typed is kept in
this browser only (`localStorage` "mca.tools"), never synced, exported or
uploaded, and deleted after 7 days or with Clear. Tools so far: call intake and
case note (`05zz3-tool-intake.js`) and the message builder (`05zz4-tool-messages.js`:
dispatch update, escalation, morning handoff, leadership update; it can fill
empty fields from the intake draft, which uses the same field names), and the unit
converter with US time zones (`05zz5-tool-convert.js`: exact factors; daylight
saving from the browser's own time zone data, with the spring-forward gap and the
fall-back hour flagged), and the VIN check and carrier lookup (`05zz6-tool-vin.js`:
49 CFR 565.15 check digit and model year; opens FMCSA SAFER's public search
page and copies the USDOT number, sending nothing itself).

Practice content by department lives in `src/05x-ops-practice.js` (Operations)
and `src/05y-sec-practice.js` (Security): simulations, calculators, scenarios,
decision trees, flashcards, glossary terms, quick-reference sheets and the
Fleet Board's Loads and Alerts tabs. Every name, unit, seal, company, domain
(`.example`) and amount in them is fictional.

Run the build, check and sweep before pushing. The build stamps content hashes
into `index.html` (`script.js?v=…`, `styles.css?v=…`) and `sw.js` (`VERSION`, a
hash of every file it precaches), so each release gets its own offline cache and
open pages offer a reload. No manual version bump is needed.

Software & Platforms facts (`src/03l-software.js`, `src/03l2-software-more.js`; page sections build into `content/software.json`) are re-checked against the
official sources every quarter; `tools/check.mjs` warns when a platform's
`checked` month is 3 or more months old.

After changing the database (`supabase/`), run `supabase/tests/access.sql` in the
Supabase SQL editor. It acts as a pretend trainer, trainee and outsider, then
rolls everything back; the error message it ends with is the result
(`ACCESS TEST PASSED: <n> checks` or `ACCESS TEST FAILED: …`).

## Writing questions

Lesson checks are rewritten to test judgment, not recall, in `src/03w-question-rewrites.js` (applied after the lesson modules at build time). Each rewrite replaces the check at the same position, so question ids, review lists and progress are kept; `was` must match the start of the question it replaces or the build stops. Answers recorded before a rewrite's `since` date are left out of question analysis.

The standard, enforced for rewritten questions by `tools/check.mjs`:
- Start from a situation with concrete details (unit, time, numbers, who is asking) where possible.
- Every wrong option is a mistake a new coordinator really makes: wrong order, wrong number, wrong owner, half an answer. No careless behaviour anyone can rule out ("ignore it", "wait and see").
- Four options, no true/false. The right answer is at most 1.1x the length of the longest wrong one, and the longest option in no more than 30% of each course's rewritten questions.
- No absolute words ("only", "all", "never") that appear only in wrong options.
- Only facts the lesson teaches. Options are shuffled on screen, so the right answer can be listed first.

Done so far: Maintenance Beginner (75 questions), Operations Beginner (47), Security Beginner (42), and the 24 before/after questions for the Maintenance levels.
