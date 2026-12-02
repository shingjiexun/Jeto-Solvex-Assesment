# Field Visit Planner — v1.0.0

A small, offline staff visit scheduling tool for Part A of the hiring assessment. Vanilla HTML, CSS and JavaScript; no framework, server or runtime dependencies.

## How to run

1. Download or clone the repository and keep its folder structure intact.
2. Double-click `index.html` in a modern browser with JavaScript enabled. The committed `dist/app.bundle.js` loads the embedded sample automatically; no installation, network access or local server is needed.
3. To use another dataset, choose **Upload JSON** and select a JSON file containing an array of visit records. `data/visits.json` is an example. Dates use `YYYY-MM-DD HH:MM`; each record needs a positive integer `id`, nonblank `staff`, `client`, `city`, `start`, and `end` (end strictly after start).
4. Review each staff schedule and its warnings. Set a valid visit to Pending, Done or Late using its status control. The daily summary updates immediately. Use Staff and Flagged only to narrow the schedule; Reset filters restores the full view.

For development, install Node.js 18 or newer (tested on Node.js 22). From the repository root:

```sh
npm run build
npm test
```

No `npm install` is necessary. Rebuild after editing `js/`; commit the generated bundle, not manual edits to it.

## Requirements and expected sample results

| Requirement | Implementation | Expected sample result |
|---|---|---|
| R1 Staff schedules | `js/scheduler.js` | Ali, Mei Ling and Ravi, chronological valid visits |
| R2 Overlaps | `js/overlap.js` | IDs 1 and 2 |
| R3 Travel gap | `js/travelGap.js` | IDs 2 and 3, 30 minutes |
| R4 Invalid records | `js/loader.js`, `js/validator.js` | ID 7 invalid; 7 valid, 1 invalid |
| R5 Status and daily totals | `js/statusStore.js`, `js/summary.js` | 6 total / 3 flagged on Dec 8; 2 total / 1 flagged on Dec 9; initially zero Done and Late |

Filters are optional presentation enhancements (`js/filters.js`). Flagged-only displays IDs 1, 2, 3 and 7; the summary remains dataset-wide. `js/app.js` orchestrates the pure modules and `js/ui.js` renders using textContent. The build combines the source modules into a classic script so startup requires no fetch or ES module loading in the browser.

## Rules and trade-offs

- Staff names are trimmed and case-sensitive. Start time, end time and ID break ordering ties. Dates use UTC internally as a timezone-neutral representation of the supplied wall-clock times.
- Touching endpoints are not overlaps. All same-staff overlapping pairs are detected, including cross-midnight pairs. Invalid records do not affect scheduling conflicts.
- Consecutive valid visits in different cities are both flagged when their gap is under 60 minutes; exactly 60 is allowed. City comparison ignores surrounding whitespace and case. Negative gaps can produce both warnings.
- Invalid records are shown with reasons, including unassigned records. Daily summaries count records by start date (unknown dates separately), and count each flagged record once even if it has several warnings.
- Status is manually assigned, in memory only. Uploading or reloading resets status; changing filters does not. Invalid visits have no status control.

## Development time — applicant to complete

- Original estimate before starting: **[enter actual original estimate]**
- Actual time spent: **[enter actual time spent]**

These personal figures must be supplied by the applicant before submission. The assessment's suggested duration is not a substitute for either value.

## AI tools used

ChatGPT was used for phased planning, JavaScript implementation, test design, regression execution, Git verification and documentation drafts. The applicant must review this description and add any other tools actually used, as well as their own contributions.

## Three useful prompts

The following are verbatim user prompts from this conversation, selected provisionally for their role in testing and implementation. The applicant should confirm these are their three most useful prompts or replace them with their preferred exact prompts from the full history.

1. `make a json file that tests every scenario` — requested a broad manual dataset and expected results, including boundary cases.
2. `check github and run all the tests` — requested remote publication checks and regression verification.
3. `start phase 6` — initiated the previously defined status-store and daily-summary implementation, with documented scope and acceptance criteria.

## One AI mistake and its correction

The Phase 7 AI-generated report listed 44 expected files. The baseline contained 42 files and Phase 7 created four new files, giving 46. Counting tracked files with `git ls-files` and comparing their Git blob hashes against GitHub exposed the discrepancy. This final review records the correct count without rewriting the historical report. The applicant should confirm or explain in their own words how they checked this mistake.

## Verification

Node's built-in test runner covers validation, strict date parsing, schedule ordering, all-pair overlaps, travel thresholds, status transitions, daily totals, filters, upload integration, version consistency and the generated classic bundle. The Phase 7 baseline passed 167 tests. Final release evidence is in `reports/phase-8-test-output.txt` and `reports/phase-8-report.md`. The fake DOM and VM tests are not real-browser tests. Direct file navigation was blocked by the browser environment in Phase 7; the applicant must verify actual browser startup, upload, keyboard navigation and mobile layout on their own computer before submission.

## Improvements with more time

- Persist status per dataset with clear reset and privacy controls.
- Support configurable travel thresholds and consistent city identifiers.
- Add real-browser automated tests and accessibility checks.
- Optimize worst-case overlap analysis for very large datasets and add performance tests.

## Submission notes

Keep the repository private or share the code only with the assessment reviewers. The separate Parts B/C/D document and complete AI conversation history must also be submitted. Do not publish the assessment PDF. Complete the personal fields above and verify the application before submission.
