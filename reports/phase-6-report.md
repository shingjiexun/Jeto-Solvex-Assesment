# Phase 6 Report — Field Visit Planner

## 1. Summary

Phase 6 implements R5 by letting users mark valid visits Pending, Done or Late and showing a daily summary of total, done, late and flagged records across all staff. It keeps validation and both scheduling warning categories independent of status, counting any flagged record only once per day. The application retains direct-open, no-server operation and the original scheduling pipeline. The Phase 5 baseline passed all 126 tests and the final Phase 6 suite passed all 153 tests. Real-browser verification remains outstanding.

Target release **v0.6.0**; implementation complete in the isolated copy. **NOT PUSHED / NOT VERIFIED ON ORIGIN**. No staff filter or flagged-only toggle implemented.

## 2. Repository details

- Repository: `shingjiexun/Jeto-Solvex-Assesment` (https://github.com/shingjiexun/Jeto-Solvex-Assesment).
- Remote baseline: `phase-5-travel-gap`, `v0.5.0` at `c55a2ff95d835a6f2fba6eee49ff3c0cb42f3126`. The prior connector comparison verified the branch and tag were identical (0 ahead, 0 behind). This turn fetched the Git blob hashes of all 40 expected files at that immutable commit and compared them with the isolated Phase 5 copy; **40/40 matched**, no discrepancies.
- Working branch: `phase-6-status-summary`; isolated path `/mnt/data/phase6-work`.
- Local baseline commit: `0e67f080837f18f47e408ddc0ecbc6eaf7b8f17e`. This is not the user's remote commit; all 40 verified file blobs match.
- Local implementation and tests commit: `15064c25d5c87cf806660972fc3063c07e7dc7ac` — Implement and test visit statuses and daily summaries (isolated copy, not in user's repo).
- Final documentation commit and annotated tag: created after writing this report, actual hashes recorded in separate `phase6-git-output.txt` and final chat report. The report cannot include its own final commit hash without changing it.
- Target tag: `v0.6.0`; branch and tag **NOT PUSHED / NOT VERIFIED ON ORIGIN**. No changes made to GitHub or the Windows working tree.

Actual preflight:

```text
$ git rev-parse --show-toplevel
/mnt/data/phase6-work
$ git status
On branch phase-5-travel-gap
nothing to commit, working tree clean
$ git branch --show-current
phase-5-travel-gap
$ git switch -c phase-6-status-summary
Switched to a new branch 'phase-6-status-summary'
```

Actual direct `git ls-remote --heads --tags origin` output:

```text
fatal: unable to access 'https://github.com/shingjiexun/Jeto-Solvex-Assesment.git/': Could not resolve host: github.com
```

The GitHub connector was used for read-only verification instead. Local commits and tags are not the user's commits and tags.

## 3. What was done

1. Read the assessment's Part A R5 requirement from the supplied PDF.
2. Copied the existing Phase 5 isolated Git repository and matched all 40 files against the published commit.
3. Ran the baseline build and 126 tests; confirmed the original bundle SHA-1 remained unchanged.
4. Created an isolated Phase 6 branch.
5. Implemented `createStatusStore(visits)` with Pending, Done and Late, valid IDs only, no input mutation, and independent dataset state.
6. Implemented `buildDailySummary(visits, statuses, overlaps, travelGaps)` with chronological UTC date buckets, unknown-date totals and distinct flagged counts.
7. Included invalid records in total/flagged counts; excluded them from Done/Late and status controls. Count duplicate-ID records separately as records.
8. Integrated a new status store for every loaded dataset, including uploads. Kept the existing load, validate, schedule, overlap and travel pipeline.
9. Added labelled native selects, a semantic table, and a polite live summary region. Update only the summary after a status change so schedule controls are not rebuilt and focus can remain on the control.
10. Preserved textContent-only dynamic text, no external dependencies, and the existing classic bundle build (already includes statusStore and summary modules).
11. Replaced the two outdated stub tests with functional tests; added app and UI tests; extended bundle and version tests.
12. Bumped version and documentation to 0.6.0, rebuilt the bundle, ran 153 final tests, and committed the implementation and tests together locally.
13. Generated a manual upload dataset and checked expected results using the actual modules.
14. Preserved the full final TAP output and prepared this report, root-relative changed-files ZIP, source listing and Git evidence. No older reports changed.

## 4. What was tested

All 153 individual tests are listed below using the actual final TAP names. The original 126 tests passed before edits; the two stub assertions were deliberately replaced, the remaining 124 tests were retained (some augmented). Added 12 status-store tests, 15 summary tests, one app interaction test and one UI test, for a net increase of 27.

| Test file | Test name | Purpose |
|---|---|---|
| `app.test.js` | initialization and upload share parsing, validation and schedule rebuilding | Application startup/upload and live status transitions/reset |
| `app.test.js` | status controls update daily totals, preserve flags and reset on upload or reinitialization | Application startup/upload and live status transitions/reset |
| `build.test.js` | deterministic bundle matches fresh build | Deterministic classic bundle, no-fetch initialization, live status and build safeguards |
| `build.test.js` | classic script has no module statements and parses | Deterministic classic bundle, no-fetch initialization, live status and build safeguards |
| `build.test.js` | bundle starts with no fetch and validates embedded sample | Deterministic classic bundle, no-fetch initialization, live status and build safeguards |
| `build.test.js` | HTML uses local classic bundle | Deterministic classic bundle, no-fetch initialization, live status and build safeguards |
| `build.test.js` | duplicate top-level declarations fail build | Deterministic classic bundle, no-fetch initialization, live status and build safeguards |
| `loader.test.js` | valid date and leap day | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-02-29 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "1900-02-29 00:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026/12/08 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-08T09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-08" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-08 09:00:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-13-08 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-00-08 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-00 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-32 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-02-30 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-04-31 09:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-08 24:00" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-08 09:60" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "   " | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date null | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date undefined | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date 123 | Date parsing, normalization and loading regression |
| `loader.test.js` | reject date "2026-12-08 09:00\\n" | Date parsing, normalization and loading regression |
| `loader.test.js` | deterministic and increasing timestamps | Date parsing, normalization and loading regression |
| `loader.test.js` | sample has eight visits; record 7 has no parse issues | Date parsing, normalization and loading regression |
| `loader.test.js` | reject JSON "" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject JSON "  " | Date parsing, normalization and loading regression |
| `loader.test.js` | reject JSON "{" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject JSON "{}" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject JSON "\\"hello\\"" | Date parsing, normalization and loading regression |
| `loader.test.js` | reject JSON null | Date parsing, normalization and loading regression |
| `loader.test.js` | empty array is valid | Date parsing, normalization and loading regression |
| `loader.test.js` | raw unchanged and bad date recorded | Date parsing, normalization and loading regression |
| `loader.test.js` | fetch success | Date parsing, normalization and loading regression |
| `loader.test.js` | network and HTTP failure use matching embedded sample | Date parsing, normalization and loading regression |
| `loader.test.js` | malformed fetched data reports error instead of masking it | Date parsing, normalization and loading regression |
| `overlap.test.js` | sample flags only Ali visits 1 and 2 in both directions | R2 overlap regression |
| `overlap.test.js` | partial overlap flags both visits regardless of input order | R2 overlap regression |
| `overlap.test.js` | touching endpoints and positive gaps are not conflicts | R2 overlap regression |
| `overlap.test.js` | nested non-adjacent visits all conflict with the containing interval | R2 overlap regression |
| `overlap.test.js` | identical intervals and equal starts flag every pair exactly once | R2 overlap regression |
| `overlap.test.js` | overlap chains do not flag non-overlapping endpoints | R2 overlap regression |
| `overlap.test.js` | different staff and case-distinct staff do not conflict; trimmed names do | R2 overlap regression |
| `overlap.test.js` | different cities do not prevent same-staff overlap detection | R2 overlap regression |
| `overlap.test.js` | cross-midnight overlaps are detected across start-date sections | R2 overlap regression |
| `overlap.test.js` | cross-midnight touching and separate dates are not conflicts | R2 overlap regression |
| `overlap.test.js` | invalid records including both duplicate IDs are excluded | R2 overlap regression |
| `overlap.test.js` | empty, single and all-invalid schedules have no overlaps | R2 overlap regression |
| `overlap.test.js` | analysis does not mutate schedules, visit objects or errors | R2 overlap regression |
| `overlap.test.js` | conflict lists are numerically sorted, unique and fresh on every analysis | R2 overlap regression |
| `scheduler.test.js` | sample schedules and invalid record 7 | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | unsorted input sorts and sorted input remains ordered | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | start ties use end then id for all six permutations | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | dates group and sort across days | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | midnight crossing uses start date and displays end date | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | staff groups trim names, preserve case, and separate identical times | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | staff order compares Unicode code points, not locale or UTF-16 units | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | invalid staff records retain original order and errors | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | missing blank non-string staff and non-object records are unassigned | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | duplicate IDs remain invalid in their staff sections | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | all invalid records have no timeline | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | single visit and empty input | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | scheduler does not mutate input or visit objects | R1 staff/date grouping and sort regression |
| `scheduler.test.js` | formatting uses fixed UTC timestamps independent of timezone | R1 staff/date grouping and sort regression |
| `smoke.test.js` | Node test runner executes ES modules | ES module test runner |
| `statusStore.test.js` | status options are exactly Pending, Done and Late and frozen | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | valid visits start Pending regardless of uploaded status | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | Pending can become Done | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | Pending can become Late | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | Done, Late and Pending replace each other, including repeated changes | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | multiple staff and visit IDs have independent status | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | invalid and unknown IDs cannot receive status | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | duplicate IDs cannot receive status even if one record otherwise valid | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | unsupported status values are rejected without changing state | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | new datasets have independent status stores even with reused IDs | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | status changes do not mutate validated input objects | R5 dataset-scoped status state, isolation and rejected updates |
| `statusStore.test.js` | empty and all-invalid datasets reject updates | R5 dataset-scoped status state, isolation and rejected updates |
| `summary.test.js` | default sample totals include invalid record and distinct overlap and travel flags | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | Done and Late immediately change counts including valid flagged visits | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | changing status removes old count; Pending is neither Done nor Late | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | all staff share a daily row and dates are ordered regardless of input order | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | UTC start date determines summary even for a midnight crossing | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | overlap-only, travel-only and dual flags count each record once | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | invalid records with start dates include missing staff and invalid ends | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | invalid records without usable start date go into unknown date bucket | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | duplicate IDs count as separate invalid records and cannot contribute status | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | invalid records cannot count as Done or Late even with a supplied status | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | empty dataset produces no dated or undated totals | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | all-invalid datasets still produce daily and unknown-date totals | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | timestamp zero is a usable date rather than an unknown date | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | summary is repeatable, returns fresh buckets and leaves input and flags unchanged | R5 daily aggregation, distinct flags and invalid/undated records |
| `summary.test.js` | sum of dated and unknown totals equals dataset length with no double counting | R5 daily aggregation, distinct flags and invalid/undated records |
| `travelGap.test.js` | sample flags only Ali visits 2 and 3 for the 30-minute intercity gap | R3 travel-gap regression |
| `travelGap.test.js` | 30-minute gap flags both visits and ignores input order | R3 travel-gap regression |
| `travelGap.test.js` | 59 minutes is below the travel threshold | R3 travel-gap regression |
| `travelGap.test.js` | exactly 60 minutes is allowed | R3 travel-gap regression |
| `travelGap.test.js` | 61 minutes and longer gaps are allowed | R3 travel-gap regression |
| `travelGap.test.js` | zero-minute intercity gap is flagged without an overlap | R3 travel-gap regression |
| `travelGap.test.js` | negative intercity gaps retain independent overlap and travel flags | R3 travel-gap regression |
| `travelGap.test.js` | same city including case and whitespace differences has no travel flag | R3 travel-gap regression |
| `travelGap.test.js` | different staff and case-distinct staff are separate; trimmed staff names group | R3 travel-gap regression |
| `travelGap.test.js` | cross-midnight travel uses actual timestamps including a visit spanning midnight | R3 travel-gap regression |
| `travelGap.test.js` | same-staff visits on different dates with a long gap are not flagged | R3 travel-gap regression |
| `travelGap.test.js` | invalid records and duplicate IDs do not interrupt consecutive valid visits | R3 travel-gap regression |
| `travelGap.test.js` | only consecutive visits are compared, not all overlapping pairs | R3 travel-gap regression |
| `travelGap.test.js` | middle visit can have two travel warnings in chronological pair order | R3 travel-gap regression |
| `travelGap.test.js` | equal starts use the existing end-time and ID tie breaks | R3 travel-gap regression |
| `travelGap.test.js` | empty, single and all-invalid schedules have no travel flags | R3 travel-gap regression |
| `travelGap.test.js` | travel analysis does not mutate input and returns fresh results | R3 travel-gap regression |
| `ui.test.js` | renders sample staff schedules, dates, IDs and invalid error | Safe text rendering, warnings, accessible summary and controls |
| `ui.test.js` | renders literal HTML-like staff and client text, count grammar, empty and errors | Safe text rendering, warnings, accessible summary and controls |
| `ui.test.js` | travel warnings use literal city text and distinguish overlap from available time | Safe text rendering, warnings, accessible summary and controls |
| `ui.test.js` | daily summary table has labelled columns, sorted dates and a final unknown-date row | Safe text rendering, warnings, accessible summary and controls |
| `validator.test.js` | valid record passes; unknown field ignored | R4 record validation regression |
| `validator.test.js` | missing id | R4 record validation regression |
| `validator.test.js` | missing staff | R4 record validation regression |
| `validator.test.js` | missing client | R4 record validation regression |
| `validator.test.js` | missing city | R4 record validation regression |
| `validator.test.js` | missing start | R4 record validation regression |
| `validator.test.js` | missing end | R4 record validation regression |
| `validator.test.js` | staff null: MISSING_FIELD | R4 record validation regression |
| `validator.test.js` | staff undefined: MISSING_FIELD | R4 record validation regression |
| `validator.test.js` | client : EMPTY_FIELD | R4 record validation regression |
| `validator.test.js` | city   : EMPTY_FIELD | R4 record validation regression |
| `validator.test.js` | id 1: WRONG_TYPE | R4 record validation regression |
| `validator.test.js` | id 1.5: WRONG_TYPE | R4 record validation regression |
| `validator.test.js` | id 0: WRONG_TYPE | R4 record validation regression |
| `validator.test.js` | id -1: WRONG_TYPE | R4 record validation regression |
| `validator.test.js` | staff 1: WRONG_TYPE | R4 record validation regression |
| `validator.test.js` | start bad: INVALID_DATE | R4 record validation regression |
| `validator.test.js` | end bad: INVALID_DATE | R4 record validation regression |
| `validator.test.js` | start 2026-02-30 09:00: INVALID_DATE | R4 record validation regression |
| `validator.test.js` | end 2026-12-08 24:00: INVALID_DATE | R4 record validation regression |
| `validator.test.js` | end 2026-12-08 08:59: END_NOT_AFTER_START | R4 record validation regression |
| `validator.test.js` | end 2026-12-08 09:00: END_NOT_AFTER_START | R4 record validation regression |
| `validator.test.js` | one minute duration valid | R4 record validation regression |
| `validator.test.js` | both dates bad, no chronology error | R4 record validation regression |
| `validator.test.js` | multiple errors reported | R4 record validation regression |
| `validator.test.js` | invalid record null | R4 record validation regression |
| `validator.test.js` | invalid record [] | R4 record validation regression |
| `validator.test.js` | invalid record "text" | R4 record validation regression |
| `validator.test.js` | invalid record 12 | R4 record validation regression |
| `validator.test.js` | input not mutated | R4 record validation regression |
| `validator.test.js` | sample only id 7 invalid | R4 record validation regression |
| `validator.test.js` | 2 duplicate ids all flagged | R4 record validation regression |
| `validator.test.js` | 3 duplicate ids all flagged | R4 record validation regression |
| `validator.test.js` | order preserved, mixed counts, empty list | R4 record validation regression |
| `version.test.js` | package and application versions match SemVer | Version consistency |

## 5. Test results

Environment: Node.js v22.16.0, npm 10.9.2, Git 2.47.3. Test runner `node:test`; assertions `node:assert/strict`; offline bundle `node:vm`; no runtime dependencies.

Actual commands (baseline and final): `npm run build`, `node --test`.

Baseline build:
```text

> field-visit-planner@0.5.0 build
> node scripts/build.js

Built dist/app.bundle.js (14434 bytes)
```

Baseline TAP summary:
```text
1..126
# tests 126
# suites 0
# pass 126
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 325.830001
```

Baseline bundle before/after: `fed55203f4f01af9e5799ec2d082a909fcd5b199`, unchanged.

Final build:
```text

> field-visit-planner@0.6.0 build
> node scripts/build.js

Built dist/app.bundle.js (18024 bytes)
```

Final bundle: 18024 bytes; Git blob SHA-1 `31cfb82d0199a375d53d3e18f9d434412dddedce`. Deterministic build test passed, including no-fetch VM initialization and interactive summary update.

Final TAP summary:
```text
1..153
# tests 153
# suites 0
# pass 153
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 360.432721
```

| Test file | PASS/FAIL | Notes |
|---|---|---|
| `app.test.js` | PASS | 2/2 |
| `build.test.js` | PASS | 5/5 |
| `loader.test.js` | PASS | 34/34 |
| `overlap.test.js` | PASS | 14/14 |
| `scheduler.test.js` | PASS | 14/14 |
| `smoke.test.js` | PASS | 1/1 |
| `statusStore.test.js` | PASS | 12/12 |
| `summary.test.js` | PASS | 15/15 |
| `travelGap.test.js` | PASS | 17/17 |
| `ui.test.js` | PASS | 4/4 |
| `validator.test.js` | PASS | 34/34 |
| `version.test.js` | PASS | 1/1 |
| **Total** | **PASS** | **153/153** |

Original sample daily totals (verified by actual test suite):

| Date | Total | Done | Late | Flagged |
|---|---:|---:|---:|---:|
| 2026-12-08 | 6 | 0 | 0 | 3 |
| 2026-12-09 | 2 | 0 | 0 | 1 |

Full final raw TAP output (also saved as `reports/phase-6-test-output.txt`):

```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 10.208033
  type: 'test'
  ...
# Subtest: status controls update daily totals, preserve flags and reset on upload or reinitialization
ok 2 - status controls update daily totals, preserve flags and reset on upload or reinitialization
  ---
  duration_ms: 4.646489
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 3 - deterministic bundle matches fresh build
  ---
  duration_ms: 6.013373
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 4 - classic script has no module statements and parses
  ---
  duration_ms: 0.37825
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 5 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 13.524714
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 6 - HTML uses local classic bundle
  ---
  duration_ms: 0.450447
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 7 - duplicate top-level declarations fail build
  ---
  duration_ms: 1.316309
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 8 - valid date and leap day
  ---
  duration_ms: 2.10048
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 9 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.291843
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 10 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.133628
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 11 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.118456
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 12 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.206636
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 13 - reject date "2026-12-08"
  ---
  duration_ms: 0.114019
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 14 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.188809
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 15 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.115782
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 16 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.345181
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 17 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.4326
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 18 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.183121
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 19 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 0.820745
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 20 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.05392
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 21 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.035663
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 22 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.032458
  type: 'test'
  ...
# Subtest: reject date ""
ok 23 - reject date ""
  ---
  duration_ms: 0.029483
  type: 'test'
  ...
# Subtest: reject date "   "
ok 24 - reject date "   "
  ---
  duration_ms: 0.027761
  type: 'test'
  ...
# Subtest: reject date null
ok 25 - reject date null
  ---
  duration_ms: 0.026219
  type: 'test'
  ...
# Subtest: reject date undefined
ok 26 - reject date undefined
  ---
  duration_ms: 0.02699
  type: 'test'
  ...
# Subtest: reject date 123
ok 27 - reject date 123
  ---
  duration_ms: 0.026449
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 28 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.027951
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 29 - deterministic and increasing timestamps
  ---
  duration_ms: 0.144965
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 30 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.314295
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 31 - reject JSON ""
  ---
  duration_ms: 0.063444
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 32 - reject JSON "  "
  ---
  duration_ms: 0.03366
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 33 - reject JSON "{"
  ---
  duration_ms: 0.06763
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 34 - reject JSON "{}"
  ---
  duration_ms: 0.031246
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 35 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.029013
  type: 'test'
  ...
# Subtest: reject JSON null
ok 36 - reject JSON null
  ---
  duration_ms: 0.026599
  type: 'test'
  ...
# Subtest: empty array is valid
ok 37 - empty array is valid
  ---
  duration_ms: 0.069553
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 38 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.256109
  type: 'test'
  ...
# Subtest: fetch success
ok 39 - fetch success
  ---
  duration_ms: 0.224342
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 40 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.723731
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 41 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.17589
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 1 and 2 in both directions
ok 42 - sample flags only Ali visits 1 and 2 in both directions
  ---
  duration_ms: 3.631837
  type: 'test'
  ...
# Subtest: partial overlap flags both visits regardless of input order
ok 43 - partial overlap flags both visits regardless of input order
  ---
  duration_ms: 0.848507
  type: 'test'
  ...
# Subtest: touching endpoints and positive gaps are not conflicts
ok 44 - touching endpoints and positive gaps are not conflicts
  ---
  duration_ms: 0.311411
  type: 'test'
  ...
# Subtest: nested non-adjacent visits all conflict with the containing interval
ok 45 - nested non-adjacent visits all conflict with the containing interval
  ---
  duration_ms: 0.422957
  type: 'test'
  ...
# Subtest: identical intervals and equal starts flag every pair exactly once
ok 46 - identical intervals and equal starts flag every pair exactly once
  ---
  duration_ms: 0.300265
  type: 'test'
  ...
# Subtest: overlap chains do not flag non-overlapping endpoints
ok 47 - overlap chains do not flag non-overlapping endpoints
  ---
  duration_ms: 0.295357
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff do not conflict; trimmed names do
ok 48 - different staff and case-distinct staff do not conflict; trimmed names do
  ---
  duration_ms: 0.321676
  type: 'test'
  ...
# Subtest: different cities do not prevent same-staff overlap detection
ok 49 - different cities do not prevent same-staff overlap detection
  ---
  duration_ms: 0.318761
  type: 'test'
  ...
# Subtest: cross-midnight overlaps are detected across start-date sections
ok 50 - cross-midnight overlaps are detected across start-date sections
  ---
  duration_ms: 0.489615
  type: 'test'
  ...
# Subtest: cross-midnight touching and separate dates are not conflicts
ok 51 - cross-midnight touching and separate dates are not conflicts
  ---
  duration_ms: 0.428704
  type: 'test'
  ...
# Subtest: invalid records including both duplicate IDs are excluded
ok 52 - invalid records including both duplicate IDs are excluded
  ---
  duration_ms: 0.279023
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no overlaps
ok 53 - empty, single and all-invalid schedules have no overlaps
  ---
  duration_ms: 0.16862
  type: 'test'
  ...
# Subtest: analysis does not mutate schedules, visit objects or errors
ok 54 - analysis does not mutate schedules, visit objects or errors
  ---
  duration_ms: 0.345131
  type: 'test'
  ...
# Subtest: conflict lists are numerically sorted, unique and fresh on every analysis
ok 55 - conflict lists are numerically sorted, unique and fresh on every analysis
  ---
  duration_ms: 0.136672
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 56 - sample schedules and invalid record 7
  ---
  duration_ms: 2.594221
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 57 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.289138
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 58 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.419651
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 59 - dates group and sort across days
  ---
  duration_ms: 0.244071
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 60 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.21637
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 61 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 1.050365
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 62 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.228087
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 63 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.192995
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 64 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.371801
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 65 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.401244
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 66 - all invalid records have no timeline
  ---
  duration_ms: 0.188679
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 67 - single visit and empty input
  ---
  duration_ms: 0.126858
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 68 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.395315
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 69 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.143052
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 70 - Node test runner executes ES modules
  ---
  duration_ms: 0.74276
  type: 'test'
  ...
# Subtest: status options are exactly Pending, Done and Late and frozen
ok 71 - status options are exactly Pending, Done and Late and frozen
  ---
  duration_ms: 1.679617
  type: 'test'
  ...
# Subtest: valid visits start Pending regardless of uploaded status
ok 72 - valid visits start Pending regardless of uploaded status
  ---
  duration_ms: 0.858311
  type: 'test'
  ...
# Subtest: Pending can become Done
ok 73 - Pending can become Done
  ---
  duration_ms: 0.341866
  type: 'test'
  ...
# Subtest: Pending can become Late
ok 74 - Pending can become Late
  ---
  duration_ms: 0.259515
  type: 'test'
  ...
# Subtest: Done, Late and Pending replace each other, including repeated changes
ok 75 - Done, Late and Pending replace each other, including repeated changes
  ---
  duration_ms: 0.21631
  type: 'test'
  ...
# Subtest: multiple staff and visit IDs have independent status
ok 76 - multiple staff and visit IDs have independent status
  ---
  duration_ms: 0.295016
  type: 'test'
  ...
# Subtest: invalid and unknown IDs cannot receive status
ok 77 - invalid and unknown IDs cannot receive status
  ---
  duration_ms: 0.364099
  type: 'test'
  ...
# Subtest: duplicate IDs cannot receive status even if one record otherwise valid
ok 78 - duplicate IDs cannot receive status even if one record otherwise valid
  ---
  duration_ms: 0.237852
  type: 'test'
  ...
# Subtest: unsupported status values are rejected without changing state
ok 79 - unsupported status values are rejected without changing state
  ---
  duration_ms: 0.444558
  type: 'test'
  ...
# Subtest: new datasets have independent status stores even with reused IDs
ok 80 - new datasets have independent status stores even with reused IDs
  ---
  duration_ms: 0.534791
  type: 'test'
  ...
# Subtest: status changes do not mutate validated input objects
ok 81 - status changes do not mutate validated input objects
  ---
  duration_ms: 0.624325
  type: 'test'
  ...
# Subtest: empty and all-invalid datasets reject updates
ok 82 - empty and all-invalid datasets reject updates
  ---
  duration_ms: 1.206176
  type: 'test'
  ...
# Subtest: default sample totals include invalid record and distinct overlap and travel flags
ok 83 - default sample totals include invalid record and distinct overlap and travel flags
  ---
  duration_ms: 3.403338
  type: 'test'
  ...
# Subtest: Done and Late immediately change counts including valid flagged visits
ok 84 - Done and Late immediately change counts including valid flagged visits
  ---
  duration_ms: 0.86479
  type: 'test'
  ...
# Subtest: changing status removes old count; Pending is neither Done nor Late
ok 85 - changing status removes old count; Pending is neither Done nor Late
  ---
  duration_ms: 0.373764
  type: 'test'
  ...
# Subtest: all staff share a daily row and dates are ordered regardless of input order
ok 86 - all staff share a daily row and dates are ordered regardless of input order
  ---
  duration_ms: 1.972961
  type: 'test'
  ...
# Subtest: UTC start date determines summary even for a midnight crossing
ok 87 - UTC start date determines summary even for a midnight crossing
  ---
  duration_ms: 0.314395
  type: 'test'
  ...
# Subtest: overlap-only, travel-only and dual flags count each record once
ok 88 - overlap-only, travel-only and dual flags count each record once
  ---
  duration_ms: 0.301486
  type: 'test'
  ...
# Subtest: invalid records with start dates include missing staff and invalid ends
ok 89 - invalid records with start dates include missing staff and invalid ends
  ---
  duration_ms: 0.303449
  type: 'test'
  ...
# Subtest: invalid records without usable start date go into unknown date bucket
ok 90 - invalid records without usable start date go into unknown date bucket
  ---
  duration_ms: 0.23682
  type: 'test'
  ...
# Subtest: duplicate IDs count as separate invalid records and cannot contribute status
ok 91 - duplicate IDs count as separate invalid records and cannot contribute status
  ---
  duration_ms: 0.805563
  type: 'test'
  ...
# Subtest: invalid records cannot count as Done or Late even with a supplied status
ok 92 - invalid records cannot count as Done or Late even with a supplied status
  ---
  duration_ms: 0.526459
  type: 'test'
  ...
# Subtest: empty dataset produces no dated or undated totals
ok 93 - empty dataset produces no dated or undated totals
  ---
  duration_ms: 0.18863
  type: 'test'
  ...
# Subtest: all-invalid datasets still produce daily and unknown-date totals
ok 94 - all-invalid datasets still produce daily and unknown-date totals
  ---
  duration_ms: 0.165445
  type: 'test'
  ...
# Subtest: timestamp zero is a usable date rather than an unknown date
ok 95 - timestamp zero is a usable date rather than an unknown date
  ---
  duration_ms: 0.251302
  type: 'test'
  ...
# Subtest: summary is repeatable, returns fresh buckets and leaves input and flags unchanged
ok 96 - summary is repeatable, returns fresh buckets and leaves input and flags unchanged
  ---
  duration_ms: 0.583003
  type: 'test'
  ...
# Subtest: sum of dated and unknown totals equals dataset length with no double counting
ok 97 - sum of dated and unknown totals equals dataset length with no double counting
  ---
  duration_ms: 0.267226
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
ok 98 - sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
  ---
  duration_ms: 3.895827
  type: 'test'
  ...
# Subtest: 30-minute gap flags both visits and ignores input order
ok 99 - 30-minute gap flags both visits and ignores input order
  ---
  duration_ms: 0.694227
  type: 'test'
  ...
# Subtest: 59 minutes is below the travel threshold
ok 100 - 59 minutes is below the travel threshold
  ---
  duration_ms: 0.313093
  type: 'test'
  ...
# Subtest: exactly 60 minutes is allowed
ok 101 - exactly 60 minutes is allowed
  ---
  duration_ms: 1.997948
  type: 'test'
  ...
# Subtest: 61 minutes and longer gaps are allowed
ok 102 - 61 minutes and longer gaps are allowed
  ---
  duration_ms: 0.301006
  type: 'test'
  ...
# Subtest: zero-minute intercity gap is flagged without an overlap
ok 103 - zero-minute intercity gap is flagged without an overlap
  ---
  duration_ms: 1.469996
  type: 'test'
  ...
# Subtest: negative intercity gaps retain independent overlap and travel flags
ok 104 - negative intercity gaps retain independent overlap and travel flags
  ---
  duration_ms: 0.387474
  type: 'test'
  ...
# Subtest: same city including case and whitespace differences has no travel flag
ok 105 - same city including case and whitespace differences has no travel flag
  ---
  duration_ms: 0.267626
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff are separate; trimmed staff names group
ok 106 - different staff and case-distinct staff are separate; trimmed staff names group
  ---
  duration_ms: 0.515273
  type: 'test'
  ...
# Subtest: cross-midnight travel uses actual timestamps including a visit spanning midnight
ok 107 - cross-midnight travel uses actual timestamps including a visit spanning midnight
  ---
  duration_ms: 0.537175
  type: 'test'
  ...
# Subtest: same-staff visits on different dates with a long gap are not flagged
ok 108 - same-staff visits on different dates with a long gap are not flagged
  ---
  duration_ms: 0.205895
  type: 'test'
  ...
# Subtest: invalid records and duplicate IDs do not interrupt consecutive valid visits
ok 109 - invalid records and duplicate IDs do not interrupt consecutive valid visits
  ---
  duration_ms: 0.209119
  type: 'test'
  ...
# Subtest: only consecutive visits are compared, not all overlapping pairs
ok 110 - only consecutive visits are compared, not all overlapping pairs
  ---
  duration_ms: 0.291692
  type: 'test'
  ...
# Subtest: middle visit can have two travel warnings in chronological pair order
ok 111 - middle visit can have two travel warnings in chronological pair order
  ---
  duration_ms: 0.955534
  type: 'test'
  ...
# Subtest: equal starts use the existing end-time and ID tie breaks
ok 112 - equal starts use the existing end-time and ID tie breaks
  ---
  duration_ms: 0.246375
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no travel flags
ok 113 - empty, single and all-invalid schedules have no travel flags
  ---
  duration_ms: 0.123503
  type: 'test'
  ...
# Subtest: travel analysis does not mutate input and returns fresh results
ok 114 - travel analysis does not mutate input and returns fresh results
  ---
  duration_ms: 0.366603
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 115 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 6.992182
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 116 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 1.107099
  type: 'test'
  ...
# Subtest: travel warnings use literal city text and distinguish overlap from available time
ok 117 - travel warnings use literal city text and distinguish overlap from available time
  ---
  duration_ms: 0.597404
  type: 'test'
  ...
# Subtest: daily summary table has labelled columns, sorted dates and a final unknown-date row
ok 118 - daily summary table has labelled columns, sorted dates and a final unknown-date row
  ---
  duration_ms: 0.99328
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 119 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.214488
  type: 'test'
  ...
# Subtest: missing id
ok 120 - missing id
  ---
  duration_ms: 0.287796
  type: 'test'
  ...
# Subtest: missing staff
ok 121 - missing staff
  ---
  duration_ms: 0.152827
  type: 'test'
  ...
# Subtest: missing client
ok 122 - missing client
  ---
  duration_ms: 0.092847
  type: 'test'
  ...
# Subtest: missing city
ok 123 - missing city
  ---
  duration_ms: 0.174388
  type: 'test'
  ...
# Subtest: missing start
ok 124 - missing start
  ---
  duration_ms: 0.129062
  type: 'test'
  ...
# Subtest: missing end
ok 125 - missing end
  ---
  duration_ms: 0.130223
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 126 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.602111
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 127 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.260636
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 128 - client : EMPTY_FIELD
  ---
  duration_ms: 0.319493
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 129 - city   : EMPTY_FIELD
  ---
  duration_ms: 0.139898
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 130 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.107509
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 131 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.055252
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 132 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.04737
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 133 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.046039
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 134 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.126387
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 135 - start bad: INVALID_DATE
  ---
  duration_ms: 0.066289
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 136 - end bad: INVALID_DATE
  ---
  duration_ms: 0.048361
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 137 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.041571
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 138 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.04073
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 139 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.039509
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 140 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.069393
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 141 - one minute duration valid
  ---
  duration_ms: 0.077394
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 142 - both dates bad, no chronology error
  ---
  duration_ms: 0.065667
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 143 - multiple errors reported
  ---
  duration_ms: 0.065928
  type: 'test'
  ...
# Subtest: invalid record null
ok 144 - invalid record null
  ---
  duration_ms: 0.069513
  type: 'test'
  ...
# Subtest: invalid record []
ok 145 - invalid record []
  ---
  duration_ms: 0.038677
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 146 - invalid record "text"
  ---
  duration_ms: 0.031838
  type: 'test'
  ...
# Subtest: invalid record 12
ok 147 - invalid record 12
  ---
  duration_ms: 0.034311
  type: 'test'
  ...
# Subtest: input not mutated
ok 148 - input not mutated
  ---
  duration_ms: 0.244071
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 149 - sample only id 7 invalid
  ---
  duration_ms: 0.362787
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 150 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.158615
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 151 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.092757
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 152 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.128791
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 153 - package and application versions match SemVer
  ---
  duration_ms: 1.071457
  type: 'test'
  ...
1..153
# tests 153
# suites 0
# pass 153
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 360.432721
```


## 6. Failures and fixes

The first post-implementation regression run had two expected failures, not concealed: the old statusStore and summary stub tests asserted that the modules exported nothing. Actual summary:
```text
1..126
# tests 126
# suites 0
# pass 124
# fail 2
# cancelled 0
# skipped 0
# todo 0
# duration_ms 286.489156
```

- `statusStore remains a stub`: expected `[]`, actual exports `VISIT_STATUSES`, `createStatusStore`.
- `summary remains a stub`: expected `[]`, actual export `buildDailySummary`.
- Replaced those now-obsolete assertions with 27 functional unit tests, and added two integration/UI tests. The next full run and final run passed all 153. No previously implemented business logic required a bug fix.
- Direct Git network access remains unavailable (DNS failure); used the verified isolated copy. Actual Windows Git state and real-browser checks are unverified. No tag/push attempted.
- No separate patch release: the stub assertions were planned replacements while developing the new 0.6.0 feature, not a fix to an already released version.

Actual second run summary:
```text
1..153
# tests 153
# suites 0
# pass 153
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 298.244322
```


## 7. Changes by file

| File | Created/Modified | What and why | Commit (isolated copy only) |
|---|---|---|---|
| `CHANGELOG.md` | Modified | Document R5 and release 0.6.0 | 15064c2 |
| `README.md` | Modified | Describe status controls, daily totals and reset policy; retain run instructions | 15064c2 |
| `css/style.css` | Modified | Style daily summary and native status controls | 15064c2 |
| `dist/app.bundle.js` | Modified | Regenerate classic IIFE bundle | 15064c2 |
| `index.html` | Modified | Add summary region with polite live updates | 15064c2 |
| `js/app.js` | Modified | Create a fresh status store per dataset and update only daily totals on status change | 15064c2 |
| `js/statusStore.js` | Modified | Replace stub with dataset-scoped status management | 15064c2 |
| `js/summary.js` | Modified | Replace stub with pure daily aggregation | 15064c2 |
| `js/ui.js` | Modified | Render accessible table, labelled native selects and unknown-date totals | 15064c2 |
| `js/version.js` | Modified | Set application version 0.6.0 | 15064c2 |
| `package.json` | Modified | Set package version 0.6.0 | 15064c2 |
| `reports/phase-6-report.md` | Created | Document phase, actual evidence, release procedure | Final documentation commit; external Git evidence |
| `reports/phase-6-test-output.txt` | Created | Preserve full unabridged final TAP output | Final documentation commit; external Git evidence |
| `test-support/dom.js` | Modified | Add fake-DOM element tags, event listeners and daily-summary root | 15064c2 |
| `tests/app.test.js` | Modified | Add full status-transition/upload/reset integration test | 15064c2 |
| `tests/build.test.js` | Modified | Verify real classic bundle updates summary on simulated status change | 15064c2 |
| `tests/statusStore.test.js` | Modified | Replace stub with 12 status tests | 15064c2 |
| `tests/summary.test.js` | Modified | Replace stub with 15 aggregation tests | 15064c2 |
| `tests/ui.test.js` | Modified | Add accessible table/controls test; update version assertions | 15064c2 |
| `tests/version.test.js` | Modified | Verify 0.6.0 consistency | 15064c2 |

Actual implementation/test commit diff (relative to local v0.5.0; excludes two documentation files that will be added in the final commit):
```text
 CHANGELOG.md              |  7 ++++
 README.md                 |  3 +-
 css/style.css             |  6 +++
 dist/app.bundle.js        | 96 +++++++++++++++++++++++++++++++++++++++++++--
 index.html                |  1 +
 js/app.js                 | 12 +++++-
 js/statusStore.js         | 15 ++++++-
 js/summary.js             | 24 +++++++++++-
 js/ui.js                  | 46 ++++++++++++++++++++++
 js/version.js             |  2 +-
 package.json              |  2 +-
 test-support/dom.js       |  6 +--
 tests/app.test.js         | 36 +++++++++++++++++
 tests/build.test.js       | 11 +++++-
 tests/statusStore.test.js | 83 ++++++++++++++++++++++++++++++++++++++-
 tests/summary.test.js     | 99 ++++++++++++++++++++++++++++++++++++++++++++++-
 tests/ui.test.js          | 20 +++++++++-
 tests/version.test.js     |  2 +-
 18 files changed, 450 insertions(+), 21 deletions(-)
```

The final full `git diff --stat v0.5.0 HEAD` is recorded in external `phase6-git-output.txt` after the report commit. Full exact changed application/test source is supplied in `phase-6-full-source.md`; report and TAP are included separately in the ZIP. Generated bundle first and last ten lines plus size and hash appear in that source listing.

## 8. Files

Final expected tracked tree (root-relative paths):
```text
Jeto-Solvex-Assesment/
  .gitignore
  CHANGELOG.md [MODIFIED]
  README.md [MODIFIED]
  css/style.css [MODIFIED]
  data/visits.json
  dist/app.bundle.js [MODIFIED]
  index.html [MODIFIED]
  js/app.js [MODIFIED]
  js/loader.js
  js/overlap.js
  js/scheduler.js
  js/statusStore.js [MODIFIED]
  js/summary.js [MODIFIED]
  js/travelGap.js
  js/ui.js [MODIFIED]
  js/validator.js
  js/version.js [MODIFIED]
  package.json [MODIFIED]
  reports/phase-1-report.md
  reports/phase-2-report.md
  reports/phase-3-report.md
  reports/phase-3-test-output.txt
  reports/phase-4-report.md
  reports/phase-4-test-output.txt
  reports/phase-5-report.md
  reports/phase-5-test-output.txt
  reports/phase-6-report.md [NEW]
  reports/phase-6-test-output.txt [NEW]
  scripts/build.js
  test-support/dom.js [MODIFIED]
  tests/app.test.js [MODIFIED]
  tests/build.test.js [MODIFIED]
  tests/loader.test.js
  tests/overlap.test.js
  tests/scheduler.test.js
  tests/smoke.test.js
  tests/statusStore.test.js [MODIFIED]
  tests/summary.test.js [MODIFIED]
  tests/travelGap.test.js
  tests/ui.test.js [MODIFIED]
  tests/validator.test.js
  tests/version.test.js [MODIFIED]
```

42 expected project files, 18 modified files, 2 new report/evidence files, no deleted files. ZIP contains exactly the 20 changed/new files; no old reports, .git or node_modules. Existing scripts/build.js and Phase 5 travel-gap logic unchanged. Root-relative paths are listed in `phase6-changed-files-list.txt`.

## 9. Manual verification

All real-browser checks are **NOT VERIFIED**. The automated fake-DOM and VM tests are not a substitute for opening the real page. On Windows, double-click index.html, verify the `file:///` URL and no console errors, and check:

- Embedded sample loads; 8 total, 7 valid and 1 invalid. Ali IDs 1,2,3; Mei Ling 4,5,6; Ravi 8 and invalid 7. R1 ordering, R4 error for ID 7, R2 warnings on IDs 1/2, R3 warnings on IDs 2/3.
- Summary rows Dec 8: 6/0/0/3; Dec 9: 2/0/0/1 (total/done/late/flagged). ID 2 counted once although both R2 and R3 apply. All valid controls start Pending; no control for invalid ID 7.
- Change ID 2 to Done, then Late, then Pending. Counts must be mutually exclusive and update immediately while preserving flags. Mark ID 8 Done; only Dec 9 Done changes. Check keyboard Tab and arrow-key use; the control should retain focus after an update.
- Upload `phase6-manual-test.json` from outside the repo. It has 14 records, 8 valid, 6 invalid (verified using actual logic). Initial expected results:

| Date | Total | Done | Late | Flagged |
|---|---:|---:|---:|---:|
| 2026-12-08 | 6 | 0 | 0 | 3 |
| 2026-12-09 | 3 | 0 | 0 | 1 |
| 2026-12-10 | 3 | 0 | 0 | 3 |
| Unknown date | 2 | 0 | 0 | 2 |

- Set IDs 2 and 9 Done and IDs 3 and 8 Late. Dec 8 becomes 6/1/1/3, Dec 9 becomes 3/1/1/1; Dec 10 and Unknown date unchanged. Switch ID 2 to Late (Dec 8: 6/0/2/3), then Pending (6/0/1/3). Invalid duplicate ID 11 has no status control. Midnight visit ID 9 counts on Dec 9 only.
- Upload the same or another dataset again: all statuses reset, even with reused IDs. Reload the page: embedded sample and Pending statuses restored. Upload empty array: No visits and No daily totals. Upload malformed JSON: readable error and no stale summary. Upload HTML-like names: literal text. Check the footer `v0.6.0`. For remaining Phase 2/3/4/5 manual edge cases, consult their prior checklists, including duplicate IDs, missing/invalid fields, chronological sorting, overlap touching/nested/cross-midnight and 59/60/61-minute travel boundaries. All remain NOT VERIFIED in a real browser.

### Windows publishing procedure (PowerShell)

Run in the real repository; stop if unexpected branch, version, dirty state or test failure. Do not reset previous branches or overwrite uncommitted work. All expected outputs below are predictions for the user's environment, not observed Windows output.

```powershell
Set-Location "C:\Users\ytche\AndroidStudioProjects\Jeto-Solvex-Assesment"
git rev-parse --show-toplevel
git status
git branch --show-current
```
Expected root `C:/Users/ytche/AndroidStudioProjects/Jeto-Solvex-Assesment`; clean working tree.

```powershell
git fetch origin
git checkout phase-5-travel-gap
git pull --ff-only origin phase-5-travel-gap
git rev-parse HEAD
Get-Content package.json
```
Expected remote baseline `c55a2ff95d835a6f2fba6eee49ff3c0cb42f3126`, version 0.5.0; pull may report Already up to date or fast-forward.

```powershell
git checkout -b phase-6-status-summary
git branch --show-current
```
Expected `phase-6-status-summary`. Create the branch **before extraction**. Download `phase-6-changed-files.zip` to Downloads. Then:

```powershell
$zip = Join-Path $HOME "Downloads\phase-6-changed-files.zip"
Expand-Archive -LiteralPath $zip -DestinationPath (Get-Location).Path -Force
Get-Content package.json
Test-Path .\js\statusStore.js
Test-Path .\reports\phase-6-report.md
Test-Path .\reports\phase-6-test-output.txt
Test-Path .\phase-6-changed-files
git status --short
```
Expected version 0.6.0; True, True, True, False; 18 modified and two new report files (Git may group untracked files).

```powershell
npm run build
node --test
git hash-object --no-filters dist/app.bundle.js
(Get-Item .\dist\app.bundle.js).Length
```
Expected 18024 bytes, 153 tests / 153 pass / 0 fail / 0 skipped; `31cfb82d0199a375d53d3e18f9d434412dddedce`. If hashes differ check source and line endings before committing.

```powershell
git status
git branch --show-current
npm run build
git add CHANGELOG.md README.md css/style.css dist/app.bundle.js index.html js/app.js js/statusStore.js js/summary.js js/ui.js js/version.js package.json test-support/dom.js tests/app.test.js tests/build.test.js tests/statusStore.test.js tests/summary.test.js tests/ui.test.js tests/version.test.js
git diff --cached --stat
git commit -m "Implement and test visit statuses and daily summaries"
npm run build
git add -A
git diff --cached --name-only
```
Expected first commit contains 18 implementation/test files; final staged files only the two new reports. Check for secrets or unexpected files, then:

```powershell
git commit -m "Document Phase 6 and preserve full test output"
git status
git log --oneline -2
git show HEAD:package.json
git ls-tree --name-only HEAD reports/
git tag -a v0.6.0 -m "Phase 6 status and summary 0.6.0"
git cat-file -t v0.6.0
git rev-parse HEAD
git rev-parse "v0.6.0^{}"
```
Expected clean Phase 6 branch, version 0.6.0, both Phase 6 reports in final commit, `tag` type, identical HEAD and peeled tag hashes. Do not overwrite an existing tag without checking its contents.

```powershell
git push -u origin phase-6-status-summary
git push origin v0.6.0
git ls-remote --heads --tags origin
git show v0.6.0:package.json
git hash-object --no-filters dist/app.bundle.js
git status
git branch --show-current
git tag -n
git diff --stat v0.5.0 HEAD
```
Expected new branch and tag pushed, remote `refs/heads/phase-6-status-summary` and peeled `refs/tags/v0.6.0^{}` point to same commit, package version 0.6.0, bundle hash `31cfb82d0199a375d53d3e18f9d434412dddedce`, clean working tree. Do not merge into main. Paste actual output for remote verification.

## 10. Assumptions and deviations

- The assessment explicitly requests Done/Late and daily total/done/late/flagged; Pending is an added default/reset status. Valid visits have exactly one status. Flagged valid visits remain markable. Invalid visits cannot be marked.
- In-memory statuses are scoped to the loaded dataset; reset on new upload, invalid upload or reload. No localStorage or persistence was required by R5. Uploaded status fields are ignored.
- UTC start date matches the existing parser; visits spanning midnight are counted once, on start date. All staff are combined. Undated invalid records go in a final Unknown date row so no record disappears. Invalid duplicates count separately because the summary is record-based, not unique ID-based.
- Flagged means invalid data OR overlap OR travel warning; independent of status. A valid visit with both warnings counts once, and status changes do not affect flag counts. Done and Late are manual, not time-based.
- Only app.js/ui.js access the DOM; dynamic strings use textContent. Native select controls chosen for accessibility and focus retention. Build module list already includes both former stubs; no changes to build script needed.
- Authorized isolated workflow, no remote modifications, no earlier reports edited. Local commit hashes differ from user's GitHub commits. Full TAP and source in downloadable Markdown/text rather than duplicated entirely in chat.
- Replaced two old stub tests, retained other 124 test definitions, added 29 functional tests overall. No filter or flagged-only toggle in this phase.

## 11. Known limitations

Real browser (file://, rendering, actual file picker, keyboard focus, accessibility announcements) and Windows working tree remain NOT VERIFIED. Remote Phase 6 branch/tag NOT PUSHED. Statuses are not persistent across reload/upload. Invalid records have no status control by design. Date summaries use the parser's UTC clock, not device timezone conversion. The no-server bundle must be rebuilt after JavaScript edits; line endings can affect raw hashes. Previous phase reports retain their historical publication statuses. Staff filter, flagged-only filter and broader integration/UI polish remain for Phase 7. Final assessment README and submission review remain later work.

## 12. Next step: Phase 7 — Integration and UI (v0.7.0)

Suggested branch `phase-7-integration-ui`, based on latest published Phase 6 branch. Scope: staff filter, flagged-only toggle, clear controls and empty states, preserve daily totals policy (document whether view filters affect summaries), responsive/readable UI, keyboard usability and regression review. Plan tests for filtering, combined filters, invalid/unassigned visibility, no-match state, status retention when filtering, upload reset behavior, counts, safe rendering, offline build and version. Likely files: index.html, css/style.css, js/app.js, js/ui.js, a pure filter helper if useful, associated tests, package/version, CHANGELOG/README, generated bundle and Phase 7 report/TAP. Risks: losing invalid records, counting dual flags twice, resetting statuses when filtering, accidental changes to scheduling logic, misleading filtered totals. Mitigate with explicit view-state rules and regression tests. Phase 7 NOT STARTED; wait for continue.

## 13. Checklist

- [x] Phase 5 published baseline and all 40 expected file hashes verified.
- [x] Baseline build and 126 tests passed; bundle unchanged.
- [x] R5 status controls, independent store and daily summary implemented.
- [x] Invalid/undated records preserved; distinct flags and UTC date aggregation tested.
- [x] Previous validation/scheduling/overlap/travel tests preserved; obsolete stubs replaced and failure recorded.
- [x] 153/153 tests passed; zero failed or skipped; full raw TAP preserved.
- [x] No-server bundle built, deterministic test passed; version 0.6.0 consistent.
- [x] All changed files listed; source and manual test procedure provided.
- [x] No later-phase logic or prior report edits.
- [ ] Actual browser verification (NOT VERIFIED).
- [ ] User's Windows Git status and tests (NOT VERIFIED).
- [ ] Branch and tag pushed to Jeto-Solvex-Assesment and verified on origin (NOT PUSHED / NOT VERIFIED).
- Final isolated report commit, tag, clean status and ZIP verification: see separate final evidence generated after this report commit.

**STOP — Wait for `continue` before Phase 7.**
