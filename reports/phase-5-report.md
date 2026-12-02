# Phase 5 Report — Field Visit Planner

## 1. Summary

Phase 5 implements R3 travel-gap detection for consecutive valid visits in each staff member's chronologically sorted schedule. Different-city visits with less than 60 minutes between the earlier end and the later start are flagged at both ends, with the cities, visit IDs and available minutes shown. Validation, schedule and overlap behavior remain intact, and the classic no-server bundle is regenerated. All 108 baseline tests and 126 final automated tests passed; real-browser behavior has not been verified.

Target release: **v0.5.0**. Implementation complete in the isolated copy. **NOT PUSHED / NOT VERIFIED ON ORIGIN** for Phase 5. No later-phase logic implemented.

## 2. Repository details

- Repository: `shingjiexun/Jeto-Solvex-Assesment` (https://github.com/shingjiexun/Jeto-Solvex-Assesment).
- Remote base: `phase-4-overlap`; `v0.4.0` points to the same commit, `90973b9bc1041e7d5d00f706bc912f2b846c21ce`.
- Working branch: `phase-5-travel-gap` in `/mnt/data/phase5-work`.
- Target tag: `v0.5.0`; local annotated tag will be verified after committing this report. See the separate final Git evidence for its actual target. Remote tag and branch **NOT PUSHED / NOT VERIFIED ON ORIGIN**.
- GitHub connector compared remote Phase 4 tag and branch: identical; ahead 0, behind 0, total commits 0. The remote branch was one commit ahead of v0.3.0.
- Copied the existing isolated Phase 4 Git repository (not a newly reconstructed codebase); freshly compared all 36 expected files against the immutable remote Phase 4 commit using Git blob hashes. All 36 matched, no differences. Previous reports preserved unchanged. The complete local baseline hash listing is in `phase5-baseline-hashes.txt` outside the repo.
- Local baseline commit `a38b685c77f699170fa4bc6a423e91f97817b44a` is not the user's remote commit; the contents match for the 36 verified files.
- User's real Windows working tree not accessible. No remote branches, tags or files modified.

Actual preflight output:

```text
$ git rev-parse --show-toplevel
/mnt/data/phase5-work
$ git branch --show-current
phase-4-overlap
$ git status
On branch phase-4-overlap
nothing to commit, working tree clean
$ git switch -c phase-5-travel-gap
Switched to a new branch 'phase-5-travel-gap'
```

Actual `git ls-remote --heads --tags origin` output (direct Git DNS blocked; connector verification above):

```text
fatal: unable to access 'https://github.com/shingjiexun/Jeto-Solvex-Assesment.git/': Could not resolve host: github.com
```


Commits already created in isolated copy, **local only, not in user's repo**:

| Commit | Message |
|---|---|
| `a38b685c77f699170fa4bc6a423e91f97817b44a` | Document Phase 4 and preserve full test output |
| `197b29a07b7c16c903e4b365da07439838108f6e` | Implement consecutive intercity travel-gap warnings |
| `72bd052d8a12ffcb1a0e436266ee76d2c00c5c1b` | Test travel-gap thresholds and offline integration |

The final documentation commit will contain this report and full TAP output. Its exact hash, final status, tag target and final `git diff --stat` are provided in the separate Git evidence file; embedding the report's own final commit hash in itself would change that hash.

## 3. What was done

1. Read R3 from the assessment PDF: different city, less than 60 minutes between the end of one visit and the start of the next.
2. Verified remote Phase 4 branch and tag are synchronized and compared all expected baseline files.
3. Ran baseline build and 108 tests before editing; bundle hash unchanged.
4. Created isolated Phase 5 branch.
5. Added `js/travelGap.js` with pure `detectTravelGaps(schedules)` and exported `TRAVEL_GAP_MINUTES = 60`.
6. Flattened each staff's valid date groups into their existing chronological order; checked only adjacent visits.
7. Compared city names with trimming and case-insensitive comparison, retaining original display data.
8. Calculated signed minutes from `next.startTs - previous.endTs`; flagged gaps strictly below 60, including zero and negative values for different cities.
9. Attached each directional gap detail to both visits; a middle visit can have incoming and outgoing warnings.
10. Integrated R3 alongside R2 in startup and JSON upload rendering.
11. Added readable warning text using `textContent` and a separate CSS class; negative gaps explicitly display overlap rather than negative available travel time.
12. Kept record validation counts, staff/date grouping, invalid lists, JSON errors, source line and overlap warnings unchanged.
13. Updated build order, README, CHANGELOG, package version and application version to 0.5.0.
14. Added 17 travel-gap unit tests, 1 additional UI test, and extended existing app, build, UI and version tests without removing earlier test cases.
15. Built and ran 126 tests twice; both passed. Built before each local code/test commit.
16. Prepared a 38-record manual fixture outside the project and verified its logic with the actual source modules.
17. Saved full raw TAP and report, prepared root-relative ZIP and full-source Markdown. No later-phase feature or remote change.

Core implementation (`js/travelGap.js`):

```javascript
// Pure R3 analysis of consecutive valid visits in each sorted staff schedule.
export const TRAVEL_GAP_MINUTES = 60;

export function detectTravelGaps(schedules) {
  const conflicts = new Map();
  const addGap = (id, gap) => {
    if (!conflicts.has(id)) conflicts.set(id, []);
    conflicts.get(id).push(gap);
  };

  for (const staff of schedules.staff) {
    const visits = staff.days.flatMap(day => day.visits);
    for (let i = 1; i < visits.length; i++) {
      const previous = visits[i - 1];
      const next = visits[i];
      if (previous.city.trim().toLowerCase() === next.city.trim().toLowerCase()) continue;
      const gapMinutes = (next.startTs - previous.endTs) / 60000;
      if (gapMinutes >= TRAVEL_GAP_MINUTES) continue;

      // Negative gaps also indicate insufficient travel time; R2 stays independent.
      const gap = {
        previousId: previous.id, nextId: next.id,
        fromCity: previous.city.trim(), toCity: next.city.trim(), gapMinutes
      };
      addGap(previous.id, gap);
      addGap(next.id, gap);
    }
  }
  return conflicts;
}
```


## 4. What was tested

The table lists every test from the final real TAP run. Existing 108 tests were retained; application, build, sample UI and version assertions were extended and one additional UI test was added. The new travel module has 17 tests.

| Test file | Test name | Purpose |
|---|---|---|
| `app.test.js` | initialization and upload share parsing, validation and schedule rebuilding | Application startup/upload, validation, scheduling and flag recalculation |
| `build.test.js` | deterministic bundle matches fresh build | Offline bundle integrity and build safeguards |
| `build.test.js` | classic script has no module statements and parses | Offline bundle integrity and build safeguards |
| `build.test.js` | bundle starts with no fetch and validates embedded sample | Offline bundle integrity and build safeguards |
| `build.test.js` | HTML uses local classic bundle | Offline bundle integrity and build safeguards |
| `build.test.js` | duplicate top-level declarations fail build | Offline bundle integrity and build safeguards |
| `loader.test.js` | valid date and leap day | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-02-29 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "1900-02-29 00:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026/12/08 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-08T09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-08" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-08 09:00:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-13-08 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-00-08 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-00 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-32 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-02-30 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-04-31 09:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-08 24:00" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-08 09:60" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "   " | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date null | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date undefined | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date 123 | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject date "2026-12-08 09:00\\n" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | deterministic and increasing timestamps | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | sample has eight visits; record 7 has no parse issues | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject JSON "" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject JSON "  " | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject JSON "{" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject JSON "{}" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject JSON "\\"hello\\"" | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | reject JSON null | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | empty array is valid | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | raw unchanged and bad date recorded | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | fetch success | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | network and HTTP failure use matching embedded sample | Date parsing, normalization and JSON loading regression |
| `loader.test.js` | malformed fetched data reports error instead of masking it | Date parsing, normalization and JSON loading regression |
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
| `scheduler.test.js` | sample schedules and invalid record 7 | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | unsorted input sorts and sorted input remains ordered | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | start ties use end then id for all six permutations | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | dates group and sort across days | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | midnight crossing uses start date and displays end date | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | staff groups trim names, preserve case, and separate identical times | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | staff order compares Unicode code points, not locale or UTF-16 units | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | invalid staff records retain original order and errors | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | missing blank non-string staff and non-object records are unassigned | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | duplicate IDs remain invalid in their staff sections | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | all invalid records have no timeline | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | single visit and empty input | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | scheduler does not mutate input or visit objects | R1 grouping, sorting and date rendering regression |
| `scheduler.test.js` | formatting uses fixed UTC timestamps independent of timezone | R1 grouping, sorting and date rendering regression |
| `smoke.test.js` | Node test runner executes ES modules | Node ES module smoke test |
| `statusStore.test.js` | statusStore remains a stub | Confirm status logic remains unimplemented |
| `summary.test.js` | summary remains a stub | Confirm daily summary remains unimplemented |
| `travelGap.test.js` | sample flags only Ali visits 2 and 3 for the 30-minute intercity gap | Confirm only the 2→3 sample pair is flagged, without changing R2 |
| `travelGap.test.js` | 30-minute gap flags both visits and ignores input order | Reciprocal flags and deterministic chronology |
| `travelGap.test.js` | 59 minutes is below the travel threshold | Below-threshold boundary |
| `travelGap.test.js` | exactly 60 minutes is allowed | Strict threshold allows equality |
| `travelGap.test.js` | 61 minutes and longer gaps are allowed | Above-threshold cases |
| `travelGap.test.js` | zero-minute intercity gap is flagged without an overlap | Zero gap with no R2 overlap |
| `travelGap.test.js` | negative intercity gaps retain independent overlap and travel flags | Negative gap produces independent R2 and R3 flags |
| `travelGap.test.js` | same city including case and whitespace differences has no travel flag | Ignore case and surrounding spaces in city comparison |
| `travelGap.test.js` | different staff and case-distinct staff are separate; trimmed staff names group | Keep unrelated staff apart, while grouping trimmed names |
| `travelGap.test.js` | cross-midnight travel uses actual timestamps including a visit spanning midnight | Cross-date timestamp subtraction including overnight visit |
| `travelGap.test.js` | same-staff visits on different dates with a long gap are not flagged | Long gaps over dates allowed |
| `travelGap.test.js` | invalid records and duplicate IDs do not interrupt consecutive valid visits | Skip invalid and duplicate-ID visits without losing valid adjacency |
| `travelGap.test.js` | only consecutive visits are compared, not all overlapping pairs | Do not apply R3 to non-consecutive pairs |
| `travelGap.test.js` | middle visit can have two travel warnings in chronological pair order | Preserve both incoming and outgoing warnings |
| `travelGap.test.js` | equal starts use the existing end-time and ID tie breaks | Use existing tie-breaking for equal starts |
| `travelGap.test.js` | empty, single and all-invalid schedules have no travel flags | Safe empty/single/all-invalid input |
| `travelGap.test.js` | travel analysis does not mutate input and returns fresh results | Deep-frozen input remains unchanged; fresh output |
| `ui.test.js` | renders sample staff schedules, dates, IDs and invalid error | Safe schedule rendering and independent warning presentation |
| `ui.test.js` | renders literal HTML-like staff and client text, count grammar, empty and errors | Safe schedule rendering and independent warning presentation |
| `ui.test.js` | travel warnings use literal city text and distinguish overlap from available time | Safe schedule rendering and independent warning presentation |
| `validator.test.js` | valid record passes; unknown field ignored | R4 validation regression |
| `validator.test.js` | missing id | R4 validation regression |
| `validator.test.js` | missing staff | R4 validation regression |
| `validator.test.js` | missing client | R4 validation regression |
| `validator.test.js` | missing city | R4 validation regression |
| `validator.test.js` | missing start | R4 validation regression |
| `validator.test.js` | missing end | R4 validation regression |
| `validator.test.js` | staff null: MISSING_FIELD | R4 validation regression |
| `validator.test.js` | staff undefined: MISSING_FIELD | R4 validation regression |
| `validator.test.js` | client : EMPTY_FIELD | R4 validation regression |
| `validator.test.js` | city   : EMPTY_FIELD | R4 validation regression |
| `validator.test.js` | id 1: WRONG_TYPE | R4 validation regression |
| `validator.test.js` | id 1.5: WRONG_TYPE | R4 validation regression |
| `validator.test.js` | id 0: WRONG_TYPE | R4 validation regression |
| `validator.test.js` | id -1: WRONG_TYPE | R4 validation regression |
| `validator.test.js` | staff 1: WRONG_TYPE | R4 validation regression |
| `validator.test.js` | start bad: INVALID_DATE | R4 validation regression |
| `validator.test.js` | end bad: INVALID_DATE | R4 validation regression |
| `validator.test.js` | start 2026-02-30 09:00: INVALID_DATE | R4 validation regression |
| `validator.test.js` | end 2026-12-08 24:00: INVALID_DATE | R4 validation regression |
| `validator.test.js` | end 2026-12-08 08:59: END_NOT_AFTER_START | R4 validation regression |
| `validator.test.js` | end 2026-12-08 09:00: END_NOT_AFTER_START | R4 validation regression |
| `validator.test.js` | one minute duration valid | R4 validation regression |
| `validator.test.js` | both dates bad, no chronology error | R4 validation regression |
| `validator.test.js` | multiple errors reported | R4 validation regression |
| `validator.test.js` | invalid record null | R4 validation regression |
| `validator.test.js` | invalid record [] | R4 validation regression |
| `validator.test.js` | invalid record "text" | R4 validation regression |
| `validator.test.js` | invalid record 12 | R4 validation regression |
| `validator.test.js` | input not mutated | R4 validation regression |
| `validator.test.js` | sample only id 7 invalid | R4 validation regression |
| `validator.test.js` | 2 duplicate ids all flagged | R4 validation regression |
| `validator.test.js` | 3 duplicate ids all flagged | R4 validation regression |
| `validator.test.js` | order preserved, mixed counts, empty list | R4 validation regression |
| `version.test.js` | package and application versions match SemVer | Semantic version and bundle consistency |

## 5. Test results

Node v22.16.0; npm 10.9.2; Git 2.47.3. Node's built-in test runner and assertions; no additional dependencies. Commands: `npm run build` followed by `node --test`.

Baseline actual build:

```text

> field-visit-planner@0.4.0 build
> node scripts/build.js

Built dist/app.bundle.js (12831 bytes)
```


Baseline final summary:

```text
1..108
# tests 108
# suites 0
# pass 108
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 326.54814
```


Baseline Git blob SHA-1 before and after rebuilding: `8d0b12a95babdbd81a8826836b92ebe3eb67b20f`. Working tree clean.

Final actual build:

```text

> field-visit-planner@0.5.0 build
> node scripts/build.js

Built dist/app.bundle.js (14434 bytes)
```


Final actual TAP summary:

```text
1..126
# tests 126
# suites 0
# pass 126
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 284.358001
```


| Test file | PASS/FAIL | Notes |
|---|---|---|
| `app.test.js` | PASS | 1/1 |
| `build.test.js` | PASS | 5/5 |
| `loader.test.js` | PASS | 34/34 |
| `overlap.test.js` | PASS | 14/14 |
| `scheduler.test.js` | PASS | 14/14 |
| `smoke.test.js` | PASS | 1/1 |
| `statusStore.test.js` | PASS | 1/1 |
| `summary.test.js` | PASS | 1/1 |
| `travelGap.test.js` | PASS | 17/17 |
| `ui.test.js` | PASS | 3/3 |
| `validator.test.js` | PASS | 34/34 |
| `version.test.js` | PASS | 1/1 |
| **Total** | **PASS** | **126/126** |

Bundle: **14,434 bytes**, raw Git blob SHA-1 `fed55203f4f01af9e5799ec2d082a909fcd5b199`. A deterministic fresh build equals the committed bundle, no module import/export remains, classic script parses, and the VM fake-DOM startup without fetch shows 8 visits, 7 valid and 1 invalid, Ali/Mei Ling/Ravi, reciprocal overlap and travel-gap warnings, and v0.5.0.

Sample: IDs 1 and 2 retain overlap flags; IDs 2 and 3 have a 30-minute Ipoh→Kampar travel warning. ID 2 displays both independent warnings. IDs 4 and 5 are same city with touching endpoints; IDs 5 and 6 have 180 minutes, no R3 flag. ID 7 stays invalid and excluded; ID 8 has no R2 or R3 flag. Counts unchanged.

Full raw Phase 4 baseline TAP:

```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 7.368971
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 2 - deterministic bundle matches fresh build
  ---
  duration_ms: 10.356545
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 3 - classic script has no module statements and parses
  ---
  duration_ms: 0.45272
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 4 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 8.855183
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 5 - HTML uses local classic bundle
  ---
  duration_ms: 0.419311
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 6 - duplicate top-level declarations fail build
  ---
  duration_ms: 1.238494
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 7 - valid date and leap day
  ---
  duration_ms: 2.968946
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 8 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.368195
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 9 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.200807
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 10 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.175029
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 11 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.340374
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 12 - reject date "2026-12-08"
  ---
  duration_ms: 0.22282
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 13 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.248018
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 14 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.12204
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 15 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.551917
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 16 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.740516
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 17 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.376127
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 18 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 1.473903
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 19 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.08839
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 20 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.083524
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 21 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.042203
  type: 'test'
  ...
# Subtest: reject date ""
ok 22 - reject date ""
  ---
  duration_ms: 0.034611
  type: 'test'
  ...
# Subtest: reject date "   "
ok 23 - reject date "   "
  ---
  duration_ms: 0.044816
  type: 'test'
  ...
# Subtest: reject date null
ok 24 - reject date null
  ---
  duration_ms: 0.030335
  type: 'test'
  ...
# Subtest: reject date undefined
ok 25 - reject date undefined
  ---
  duration_ms: 0.027641
  type: 'test'
  ...
# Subtest: reject date 123
ok 26 - reject date 123
  ---
  duration_ms: 0.026489
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 27 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.028542
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 28 - deterministic and increasing timestamps
  ---
  duration_ms: 0.22944
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 29 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.474573
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 30 - reject JSON ""
  ---
  duration_ms: 0.111576
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 31 - reject JSON "  "
  ---
  duration_ms: 0.076474
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 32 - reject JSON "{"
  ---
  duration_ms: 0.174168
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 33 - reject JSON "{}"
  ---
  duration_ms: 0.086999
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 34 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.076844
  type: 'test'
  ...
# Subtest: reject JSON null
ok 35 - reject JSON null
  ---
  duration_ms: 0.06723
  type: 'test'
  ...
# Subtest: empty array is valid
ok 36 - empty array is valid
  ---
  duration_ms: 0.134039
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 37 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.443877
  type: 'test'
  ...
# Subtest: fetch success
ok 38 - fetch success
  ---
  duration_ms: 0.304281
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 39 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.954062
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 40 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.201799
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 1 and 2 in both directions
ok 41 - sample flags only Ali visits 1 and 2 in both directions
  ---
  duration_ms: 4.736864
  type: 'test'
  ...
# Subtest: partial overlap flags both visits regardless of input order
ok 42 - partial overlap flags both visits regardless of input order
  ---
  duration_ms: 1.246746
  type: 'test'
  ...
# Subtest: touching endpoints and positive gaps are not conflicts
ok 43 - touching endpoints and positive gaps are not conflicts
  ---
  duration_ms: 0.456276
  type: 'test'
  ...
# Subtest: nested non-adjacent visits all conflict with the containing interval
ok 44 - nested non-adjacent visits all conflict with the containing interval
  ---
  duration_ms: 0.616242
  type: 'test'
  ...
# Subtest: identical intervals and equal starts flag every pair exactly once
ok 45 - identical intervals and equal starts flag every pair exactly once
  ---
  duration_ms: 0.421975
  type: 'test'
  ...
# Subtest: overlap chains do not flag non-overlapping endpoints
ok 46 - overlap chains do not flag non-overlapping endpoints
  ---
  duration_ms: 0.405571
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff do not conflict; trimmed names do
ok 47 - different staff and case-distinct staff do not conflict; trimmed names do
  ---
  duration_ms: 0.458038
  type: 'test'
  ...
# Subtest: different cities do not prevent same-staff overlap detection
ok 48 - different cities do not prevent same-staff overlap detection
  ---
  duration_ms: 0.392421
  type: 'test'
  ...
# Subtest: cross-midnight overlaps are detected across start-date sections
ok 49 - cross-midnight overlaps are detected across start-date sections
  ---
  duration_ms: 0.697112
  type: 'test'
  ...
# Subtest: cross-midnight touching and separate dates are not conflicts
ok 50 - cross-midnight touching and separate dates are not conflicts
  ---
  duration_ms: 0.666847
  type: 'test'
  ...
# Subtest: invalid records including both duplicate IDs are excluded
ok 51 - invalid records including both duplicate IDs are excluded
  ---
  duration_ms: 0.370639
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no overlaps
ok 52 - empty, single and all-invalid schedules have no overlaps
  ---
  duration_ms: 0.214107
  type: 'test'
  ...
# Subtest: analysis does not mutate schedules, visit objects or errors
ok 53 - analysis does not mutate schedules, visit objects or errors
  ---
  duration_ms: 0.541181
  type: 'test'
  ...
# Subtest: conflict lists are numerically sorted, unique and fresh on every analysis
ok 54 - conflict lists are numerically sorted, unique and fresh on every analysis
  ---
  duration_ms: 0.20891
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 55 - sample schedules and invalid record 7
  ---
  duration_ms: 3.486753
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 56 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.451188
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 57 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.64195
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 58 - dates group and sort across days
  ---
  duration_ms: 0.362627
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 59 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.527041
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 60 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 2.040191
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 61 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.272894
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 62 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.220657
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 63 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.517115
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 64 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.683091
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 65 - all invalid records have no timeline
  ---
  duration_ms: 0.239825
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 66 - single visit and empty input
  ---
  duration_ms: 0.122231
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 67 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.428915
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 68 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.144263
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 69 - Node test runner executes ES modules
  ---
  duration_ms: 0.537075
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 70 - statusStore remains a stub
  ---
  duration_ms: 0.948505
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 71 - summary remains a stub
  ---
  duration_ms: 1.115061
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 72 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 4.592701
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 73 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 0.931459
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 74 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.845443
  type: 'test'
  ...
# Subtest: missing id
ok 75 - missing id
  ---
  duration_ms: 0.433812
  type: 'test'
  ...
# Subtest: missing staff
ok 76 - missing staff
  ---
  duration_ms: 0.175951
  type: 'test'
  ...
# Subtest: missing client
ok 77 - missing client
  ---
  duration_ms: 0.161419
  type: 'test'
  ...
# Subtest: missing city
ok 78 - missing city
  ---
  duration_ms: 0.278453
  type: 'test'
  ...
# Subtest: missing start
ok 79 - missing start
  ---
  duration_ms: 0.217702
  type: 'test'
  ...
# Subtest: missing end
ok 80 - missing end
  ---
  duration_ms: 0.219766
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 81 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.898471
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 82 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.468553
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 83 - client : EMPTY_FIELD
  ---
  duration_ms: 0.477838
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 84 - city   : EMPTY_FIELD
  ---
  duration_ms: 0.226245
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 85 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.097495
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 86 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.087309
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 87 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.055933
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 88 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.055362
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 89 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.160308
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 90 - start bad: INVALID_DATE
  ---
  duration_ms: 0.069614
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 91 - end bad: INVALID_DATE
  ---
  duration_ms: 0.04777
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 92 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.039148
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 93 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.079518
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 94 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.043824
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 95 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.037185
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 96 - one minute duration valid
  ---
  duration_ms: 0.065887
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 97 - both dates bad, no chronology error
  ---
  duration_ms: 0.063874
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 98 - multiple errors reported
  ---
  duration_ms: 0.062863
  type: 'test'
  ...
# Subtest: invalid record null
ok 99 - invalid record null
  ---
  duration_ms: 0.062503
  type: 'test'
  ...
# Subtest: invalid record []
ok 100 - invalid record []
  ---
  duration_ms: 0.064466
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 101 - invalid record "text"
  ---
  duration_ms: 0.036855
  type: 'test'
  ...
# Subtest: invalid record 12
ok 102 - invalid record 12
  ---
  duration_ms: 0.123222
  type: 'test'
  ...
# Subtest: input not mutated
ok 103 - input not mutated
  ---
  duration_ms: 0.33045
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 104 - sample only id 7 invalid
  ---
  duration_ms: 0.363248
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 105 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.210111
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 106 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.094279
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 107 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.160788
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 108 - package and application versions match SemVer
  ---
  duration_ms: 1.53966
  type: 'test'
  ...
1..108
# tests 108
# suites 0
# pass 108
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 326.54814
```


Full raw Phase 5 TAP (also saved unmodified at `reports/phase-5-test-output.txt`):

```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 6.630147
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 2 - deterministic bundle matches fresh build
  ---
  duration_ms: 3.970479
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 3 - classic script has no module statements and parses
  ---
  duration_ms: 0.356868
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 4 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 9.25968
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 5 - HTML uses local classic bundle
  ---
  duration_ms: 0.56015
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 6 - duplicate top-level declarations fail build
  ---
  duration_ms: 1.407905
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 7 - valid date and leap day
  ---
  duration_ms: 1.674349
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 8 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.173316
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 9 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.103132
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 10 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.068702
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 11 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.1217
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 12 - reject date "2026-12-08"
  ---
  duration_ms: 0.091295
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 13 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.10797
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 14 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.110554
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 15 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.350089
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 16 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.319333
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 17 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.158865
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 18 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 1.414404
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 19 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.062312
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 20 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.037916
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 21 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.032548
  type: 'test'
  ...
# Subtest: reject date ""
ok 22 - reject date ""
  ---
  duration_ms: 0.027651
  type: 'test'
  ...
# Subtest: reject date "   "
ok 23 - reject date "   "
  ---
  duration_ms: 0.029885
  type: 'test'
  ...
# Subtest: reject date null
ok 24 - reject date null
  ---
  duration_ms: 0.02664
  type: 'test'
  ...
# Subtest: reject date undefined
ok 25 - reject date undefined
  ---
  duration_ms: 0.026419
  type: 'test'
  ...
# Subtest: reject date 123
ok 26 - reject date 123
  ---
  duration_ms: 0.026199
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 27 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.02714
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 28 - deterministic and increasing timestamps
  ---
  duration_ms: 0.143843
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 29 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.402046
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 30 - reject JSON ""
  ---
  duration_ms: 0.082812
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 31 - reject JSON "  "
  ---
  duration_ms: 0.037846
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 32 - reject JSON "{"
  ---
  duration_ms: 0.070935
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 33 - reject JSON "{}"
  ---
  duration_ms: 0.035022
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 34 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.033519
  type: 'test'
  ...
# Subtest: reject JSON null
ok 35 - reject JSON null
  ---
  duration_ms: 0.029304
  type: 'test'
  ...
# Subtest: empty array is valid
ok 36 - empty array is valid
  ---
  duration_ms: 0.103273
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 37 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.40509
  type: 'test'
  ...
# Subtest: fetch success
ok 38 - fetch success
  ---
  duration_ms: 0.222329
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 39 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.671404
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 40 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.167157
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 1 and 2 in both directions
ok 41 - sample flags only Ali visits 1 and 2 in both directions
  ---
  duration_ms: 4.033493
  type: 'test'
  ...
# Subtest: partial overlap flags both visits regardless of input order
ok 42 - partial overlap flags both visits regardless of input order
  ---
  duration_ms: 0.756119
  type: 'test'
  ...
# Subtest: touching endpoints and positive gaps are not conflicts
ok 43 - touching endpoints and positive gaps are not conflicts
  ---
  duration_ms: 0.336778
  type: 'test'
  ...
# Subtest: nested non-adjacent visits all conflict with the containing interval
ok 44 - nested non-adjacent visits all conflict with the containing interval
  ---
  duration_ms: 0.39798
  type: 'test'
  ...
# Subtest: identical intervals and equal starts flag every pair exactly once
ok 45 - identical intervals and equal starts flag every pair exactly once
  ---
  duration_ms: 0.422075
  type: 'test'
  ...
# Subtest: overlap chains do not flag non-overlapping endpoints
ok 46 - overlap chains do not flag non-overlapping endpoints
  ---
  duration_ms: 0.348355
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff do not conflict; trimmed names do
ok 47 - different staff and case-distinct staff do not conflict; trimmed names do
  ---
  duration_ms: 1.271182
  type: 'test'
  ...
# Subtest: different cities do not prevent same-staff overlap detection
ok 48 - different cities do not prevent same-staff overlap detection
  ---
  duration_ms: 0.340143
  type: 'test'
  ...
# Subtest: cross-midnight overlaps are detected across start-date sections
ok 49 - cross-midnight overlaps are detected across start-date sections
  ---
  duration_ms: 0.489785
  type: 'test'
  ...
# Subtest: cross-midnight touching and separate dates are not conflicts
ok 50 - cross-midnight touching and separate dates are not conflicts
  ---
  duration_ms: 0.531998
  type: 'test'
  ...
# Subtest: invalid records including both duplicate IDs are excluded
ok 51 - invalid records including both duplicate IDs are excluded
  ---
  duration_ms: 0.404238
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no overlaps
ok 52 - empty, single and all-invalid schedules have no overlaps
  ---
  duration_ms: 0.138455
  type: 'test'
  ...
# Subtest: analysis does not mutate schedules, visit objects or errors
ok 53 - analysis does not mutate schedules, visit objects or errors
  ---
  duration_ms: 0.420252
  type: 'test'
  ...
# Subtest: conflict lists are numerically sorted, unique and fresh on every analysis
ok 54 - conflict lists are numerically sorted, unique and fresh on every analysis
  ---
  duration_ms: 0.146727
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 55 - sample schedules and invalid record 7
  ---
  duration_ms: 3.465761
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 56 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.292573
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 57 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.326253
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 58 - dates group and sort across days
  ---
  duration_ms: 0.329168
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 59 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.220387
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 60 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 1.098847
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 61 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.241117
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 62 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.223691
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 63 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.344039
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 64 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.644294
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 65 - all invalid records have no timeline
  ---
  duration_ms: 0.222479
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 66 - single visit and empty input
  ---
  duration_ms: 0.133668
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 67 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.490286
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 68 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.143463
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 69 - Node test runner executes ES modules
  ---
  duration_ms: 0.608041
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 70 - statusStore remains a stub
  ---
  duration_ms: 0.97301
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 71 - summary remains a stub
  ---
  duration_ms: 0.97979
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
ok 72 - sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
  ---
  duration_ms: 3.469627
  type: 'test'
  ...
# Subtest: 30-minute gap flags both visits and ignores input order
ok 73 - 30-minute gap flags both visits and ignores input order
  ---
  duration_ms: 0.631775
  type: 'test'
  ...
# Subtest: 59 minutes is below the travel threshold
ok 74 - 59 minutes is below the travel threshold
  ---
  duration_ms: 0.187908
  type: 'test'
  ...
# Subtest: exactly 60 minutes is allowed
ok 75 - exactly 60 minutes is allowed
  ---
  duration_ms: 0.190201
  type: 'test'
  ...
# Subtest: 61 minutes and longer gaps are allowed
ok 76 - 61 minutes and longer gaps are allowed
  ---
  duration_ms: 0.204362
  type: 'test'
  ...
# Subtest: zero-minute intercity gap is flagged without an overlap
ok 77 - zero-minute intercity gap is flagged without an overlap
  ---
  duration_ms: 1.141781
  type: 'test'
  ...
# Subtest: negative intercity gaps retain independent overlap and travel flags
ok 78 - negative intercity gaps retain independent overlap and travel flags
  ---
  duration_ms: 0.463296
  type: 'test'
  ...
# Subtest: same city including case and whitespace differences has no travel flag
ok 79 - same city including case and whitespace differences has no travel flag
  ---
  duration_ms: 0.327144
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff are separate; trimmed staff names group
ok 80 - different staff and case-distinct staff are separate; trimmed staff names group
  ---
  duration_ms: 0.495574
  type: 'test'
  ...
# Subtest: cross-midnight travel uses actual timestamps including a visit spanning midnight
ok 81 - cross-midnight travel uses actual timestamps including a visit spanning midnight
  ---
  duration_ms: 0.522735
  type: 'test'
  ...
# Subtest: same-staff visits on different dates with a long gap are not flagged
ok 82 - same-staff visits on different dates with a long gap are not flagged
  ---
  duration_ms: 0.206937
  type: 'test'
  ...
# Subtest: invalid records and duplicate IDs do not interrupt consecutive valid visits
ok 83 - invalid records and duplicate IDs do not interrupt consecutive valid visits
  ---
  duration_ms: 0.226185
  type: 'test'
  ...
# Subtest: only consecutive visits are compared, not all overlapping pairs
ok 84 - only consecutive visits are compared, not all overlapping pairs
  ---
  duration_ms: 0.208058
  type: 'test'
  ...
# Subtest: middle visit can have two travel warnings in chronological pair order
ok 85 - middle visit can have two travel warnings in chronological pair order
  ---
  duration_ms: 0.129342
  type: 'test'
  ...
# Subtest: equal starts use the existing end-time and ID tie breaks
ok 86 - equal starts use the existing end-time and ID tie breaks
  ---
  duration_ms: 0.235468
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no travel flags
ok 87 - empty, single and all-invalid schedules have no travel flags
  ---
  duration_ms: 0.124104
  type: 'test'
  ...
# Subtest: travel analysis does not mutate input and returns fresh results
ok 88 - travel analysis does not mutate input and returns fresh results
  ---
  duration_ms: 0.368025
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 89 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 6.644169
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 90 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 1.76924
  type: 'test'
  ...
# Subtest: travel warnings use literal city text and distinguish overlap from available time
ok 91 - travel warnings use literal city text and distinguish overlap from available time
  ---
  duration_ms: 1.329689
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 92 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.313014
  type: 'test'
  ...
# Subtest: missing id
ok 93 - missing id
  ---
  duration_ms: 0.380874
  type: 'test'
  ...
# Subtest: missing staff
ok 94 - missing staff
  ---
  duration_ms: 0.122732
  type: 'test'
  ...
# Subtest: missing client
ok 95 - missing client
  ---
  duration_ms: 0.092798
  type: 'test'
  ...
# Subtest: missing city
ok 96 - missing city
  ---
  duration_ms: 0.341796
  type: 'test'
  ...
# Subtest: missing start
ok 97 - missing start
  ---
  duration_ms: 0.138365
  type: 'test'
  ...
# Subtest: missing end
ok 98 - missing end
  ---
  duration_ms: 0.138155
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 99 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.858541
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 100 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.292193
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 101 - client : EMPTY_FIELD
  ---
  duration_ms: 0.359142
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 102 - city   : EMPTY_FIELD
  ---
  duration_ms: 1.104746
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 103 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.083864
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 104 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.288317
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 105 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.063714
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 106 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.049884
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 107 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.170062
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 108 - start bad: INVALID_DATE
  ---
  duration_ms: 0.066668
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 109 - end bad: INVALID_DATE
  ---
  duration_ms: 0.046909
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 110 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.120299
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 111 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.063595
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 112 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.041852
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 113 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.038327
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 114 - one minute duration valid
  ---
  duration_ms: 0.072587
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 115 - both dates bad, no chronology error
  ---
  duration_ms: 0.065858
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 116 - multiple errors reported
  ---
  duration_ms: 0.066679
  type: 'test'
  ...
# Subtest: invalid record null
ok 117 - invalid record null
  ---
  duration_ms: 0.063684
  type: 'test'
  ...
# Subtest: invalid record []
ok 118 - invalid record []
  ---
  duration_ms: 0.038347
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 119 - invalid record "text"
  ---
  duration_ms: 0.089402
  type: 'test'
  ...
# Subtest: invalid record 12
ok 120 - invalid record 12
  ---
  duration_ms: 0.061371
  type: 'test'
  ...
# Subtest: input not mutated
ok 121 - input not mutated
  ---
  duration_ms: 0.264883
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 122 - sample only id 7 invalid
  ---
  duration_ms: 0.395436
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 123 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.216991
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 124 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.093188
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 125 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.127499
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 126 - package and application versions match SemVer
  ---
  duration_ms: 1.131325
  type: 'test'
  ...
1..126
# tests 126
# suites 0
# pass 126
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 284.358001
```


## 6. Failures and fixes

No automated failures: first and final Phase 5 runs both passed 126/126, baseline 108/108. No patch bump required. Direct Git network access failed with DNS as shown above; the authorized isolated-copy approach and GitHub connector verification were used. No source mismatch was found. Real-browser and user-side Git verification are outstanding; do not mark them passed.

## 7. Changes by file

| File | Action | Purpose | Commit (isolated copy only) |
|---|---|---|---|
| `CHANGELOG.md` | Modified | Record v0.5.0 release and travel gap rules | 197b29a |
| `README.md` | Modified | Describe R3 and keep direct-open instructions | 197b29a |
| `css/style.css` | Modified | Style readable travel warnings | 197b29a |
| `dist/app.bundle.js` | Modified | Regenerate classic offline bundle from source | 197b29a |
| `js/app.js` | Modified | Calculate travel analysis for startup and upload | 197b29a |
| `js/travelGap.js` | Created | New pure analysis of adjacent valid same-staff visits | 197b29a |
| `js/ui.js` | Modified | Render direction, cities, gap and threshold with textContent | 197b29a |
| `js/version.js` | Modified | Set APP_VERSION to 0.5.0 | 197b29a |
| `package.json` | Modified | Set package version to 0.5.0 | 197b29a |
| `scripts/build.js` | Modified | Add travelGap module to deterministic build order | 197b29a |
| `tests/app.test.js` | Modified | Verify upload recalculation and clearing travel warnings | 72bd052 |
| `tests/build.test.js` | Modified | Check sample travel warnings in offline VM | 72bd052 |
| `tests/travelGap.test.js` | Created | 17 new unit tests for R3 edge cases | 72bd052 |
| `tests/ui.test.js` | Modified | Verify sample travel warnings and safe negative-gap rendering | 72bd052 |
| `tests/version.test.js` | Modified | Verify 0.5.0 across version files and bundle | 72bd052 |
| `reports/phase-5-report.md` | Created | Document implementation, evidence, assumptions and release procedure | Documentation commit; see external final Git evidence |
| `reports/phase-5-test-output.txt` | Created | Preserve unabridged final TAP output | Documentation commit; see external final Git evidence |

Actual `git diff --stat v0.4.0 HEAD` after the implementation and test commits, before the two new evidence files are committed:

```text
 CHANGELOG.md            |   7 ++++
 README.md               |   3 +-
 css/style.css           |   1 +
 dist/app.bundle.js      |  45 ++++++++++++++++++++-
 js/app.js               |   3 +-
 js/travelGap.js         |  30 ++++++++++++++
 js/ui.js                |   8 ++++
 js/version.js           |   2 +-
 package.json            |   2 +-
 scripts/build.js        |   2 +-
 tests/app.test.js       |   8 ++++
 tests/build.test.js     |   4 +-
 tests/travelGap.test.js | 102 ++++++++++++++++++++++++++++++++++++++++++++++++
 tests/ui.test.js        |  25 +++++++++++-
 tests/version.test.js   |   2 +-
 15 files changed, 233 insertions(+), 11 deletions(-)
```


The final diff including both reports is recorded in the separate final Git evidence after the documentation commit. The complete changed source Markdown contains exact source of all 15 code/test/documentation changes, except the generated bundle is represented by its size, hash, first and last ten lines; the exact bundle itself is in the ZIP. The report and raw TAP files are supplied separately and inside the ZIP.

Generated bundle first 10 lines:

```javascript
// Generated by scripts/build.js; do not edit.
(function () {
"use strict";
// js/version.js
const APP_VERSION = "0.5.0";

// js/loader.js
function parseDateTime(str) {
  const fail = error => ({ ok: false, error });
  if (typeof str !== 'string') return fail('Expected a date string');
```


Generated bundle last 10 lines:

```javascript
    const current = ++requestId;
    let result;
    try { result = parseVisitsJson(await file.text()); }
    catch { result = { ok: false, error: 'Unable to read file' }; }
    if (current === requestId) renderValidated({ ...result, source: 'uploaded' });
  });
}

if (typeof document !== 'undefined') initialize();
})();
```


## 8. Files

Final expected repo tree (all tracked root-relative files):

```text
Jeto-Solvex-Assesment/
  .gitignore
  CHANGELOG.md [MODIFIED]
  README.md [MODIFIED]
  css/style.css [MODIFIED]
  data/visits.json
  dist/app.bundle.js [MODIFIED]
  index.html
  js/app.js [MODIFIED]
  js/loader.js
  js/overlap.js
  js/scheduler.js
  js/statusStore.js
  js/summary.js
  js/travelGap.js [NEW]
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
  reports/phase-5-report.md [NEW]
  reports/phase-5-test-output.txt [NEW]
  scripts/build.js [MODIFIED]
  test-support/dom.js
  tests/app.test.js [MODIFIED]
  tests/build.test.js [MODIFIED]
  tests/loader.test.js
  tests/overlap.test.js
  tests/scheduler.test.js
  tests/smoke.test.js
  tests/statusStore.test.js
  tests/summary.test.js
  tests/travelGap.test.js [NEW]
  tests/ui.test.js [MODIFIED]
  tests/validator.test.js
  tests/version.test.js [MODIFIED]
```


17 changed files (13 modified, 4 new); 40 expected total project files; 12 test files; 126 tests. No deleted files. ZIP is root-relative, excludes `.git`, `node_modules`, unchanged files and old reports.

## 9. Manual verification and Windows publication commands

### Browser checklist (all actual browser checks NOT VERIFIED)

- [ ] Double-click `index.html`; address is `file:///`, no server or install.
- [ ] Embedded sample starts, 8 visits, 7 valid and 1 invalid; footer v0.5.0.
- [ ] Staff groups Ali, Mei Ling, Ravi in order, sorted visits under correct start dates.
- [ ] IDs 1 and 2 overlap; IDs 2 and 3 show travel gap (30 min available, 60 required). ID 2 has both warnings.
- [ ] IDs 4, 5, 6, 8 have no R3 warning; record 7 still displays invalid and its original chronological error.
- [ ] Upload unsorted records; new schedules replace previous staff groups; duplicate IDs flagged and excluded; missing staff in unassigned list.
- [ ] Upload 59, 60, 61 and zero-minute intercity boundaries; only 59 and zero flagged.
- [ ] Negative gap displays overlap duration and both R2 and R3 if different cities.
- [ ] Same city including case/space variation not flagged for R3; different staff never compared.
- [ ] Cross-midnight visit uses the true gap; valid crossing displays end date.
- [ ] Empty JSON array shows No visits; malformed JSON and wrong-root JSON show error; empty file handled.
- [ ] Single/multiple visit count grammar correct, invalid-only sections visible, HTML-like staff/client/city names display literal text.
- [ ] Upload a new dataset with no conflicts; old warning flags disappear.

Manual fixture: `phase5-manual-test.json` (supplied separately, not in repo ZIP). Logic was executed with the actual loader/validator/scheduler/overlap/travelGap modules. Expected: 38 total, 33 valid, 5 invalid, 2 unassigned, 21 distinct travel-flagged visits, 11 travel pairs, 7 overlap-flagged visits. The following are the exact travel pairs (both ends flagged; no other travel flags):

| Earlier → later ID | Signed gap in minutes | Cities |
|---|---:|---|
| 1 → 2 | 30 | Ipoh → Kampar |
| 3 → 4 | 59 | Ipoh → Kampar |
| 9 → 10 | 0 | Ipoh → Kampar |
| 11 → 12 | -30 | Ipoh → Kampar |
| 17 → 18 | 30 | Ipoh → Kampar |
| 19 → 20 | 30 | Ipoh → Kampar |
| 23 → 24 | 15 | Ipoh → Kampar |
| 24 → 25 | 20 | Kampar → Taiping |
| 27 → 28 | 30 | Ipoh → Kampar |
| 29 → 30 | 30 | Ipoh → Kampar |
| 34 → 35 | 30 | &lt;b>x&lt;/b> → Ipoh |

Overlap IDs: 11, 12, 13, 14, 26, 27, 28. Invalid records: ID 21 (empty city), both records ID 22 (duplicates), ID 36 (missing staff), null record. The last two are unassigned. IDs 5/6 exactly 60 minutes and 7/8 61 minutes are not travel flagged. ID 24 has two travel warnings. Actual file picker/rendering are not verified by this logic run.

### PowerShell — apply and publish to user's actual repository

1. Verify location and clean state before changing files:

```powershell
Set-Location "C:\Users\ytche\AndroidStudioProjects\Jeto-Solvex-Assesment"
git rev-parse --show-toplevel
git status
git branch --show-current
```

Expected root `C:/Users/ytche/AndroidStudioProjects/Jeto-Solvex-Assesment`; clean working tree. Stop if there are unexplained changes.

2. Fetch and update the correct baseline (not `phase-2-validation`):

```powershell
git fetch origin
git checkout phase-4-overlap
git pull --ff-only origin phase-4-overlap
git rev-parse HEAD
Get-Content package.json
```

Expected remote base commit `90973b9bc1041e7d5d00f706bc912f2b846c21ce`, version 0.4.0. If the branch has advanced since verification, inspect differences before applying.

3. Create the new branch BEFORE extracting, and verify the name:

```powershell
git checkout -b phase-5-travel-gap
git branch --show-current
```

Expected `phase-5-travel-gap`. If it already exists, inspect it instead of recreating/overwriting it.

4. Download `phase-5-changed-files.zip` to Downloads, then overlay its contents. This intentionally replaces the 13 modified files and adds 4 new files; no deletions.

```powershell
$zip = Join-Path $HOME "Downloads\phase-5-changed-files.zip"
Expand-Archive -LiteralPath $zip -DestinationPath (Get-Location).Path -Force
Get-Content package.json
Test-Path .\js\travelGap.js
Test-Path .\reports\phase-5-report.md
Test-Path .\reports\phase-5-test-output.txt
Test-Path .\phase-5-changed-files
git status --short
```

Expected version 0.5.0, then True, True, True, False, and 17 new/modified files. No nested folder.

5. Build then test; stop if a command fails:

```powershell
npm run build
node --test
git hash-object --no-filters dist/app.bundle.js
(Get-Item .\dist\app.bundle.js).Length
```

Expected 14,434 bytes; 126 tests, 126 passed, 0 failed/skipped; hash `fed55203f4f01af9e5799ec2d082a909fcd5b199`. Runtime duration may differ. If hash differs, inspect Git line-ending settings and sources rather than changing the release tag.

6. Commit in small groups, running the build before every commit. Review staging; no secrets or unrelated files.

```powershell
git status
git branch --show-current
npm run build
git add CHANGELOG.md README.md css/style.css dist/app.bundle.js js/app.js js/travelGap.js js/ui.js js/version.js package.json scripts/build.js
git diff --cached --stat
git commit -m "Implement consecutive intercity travel-gap warnings"
npm run build
git add tests/app.test.js tests/build.test.js tests/travelGap.test.js tests/ui.test.js tests/version.test.js
git commit -m "Test travel-gap thresholds and offline integration"
npm run build
git status
git add -A
git diff --cached --name-only
```

Expected staged remainder: only `reports/phase-5-report.md` and `reports/phase-5-test-output.txt`. If unrelated files appear, unstage them before committing.

```powershell
git commit -m "Document Phase 5 and preserve full test output"
git status
git log --oneline -3
git show HEAD:package.json
git ls-tree --name-only HEAD reports/
```

Expected clean `phase-5-travel-gap` working tree; version 0.5.0 and the report plus TAP present. User-side hashes will differ from isolated hashes.

7. Tag only after the final report commit, check annotated type and peeled commit:

```powershell
git tag -a v0.5.0 -m "Phase 5 travel gap 0.5.0"
git cat-file -t v0.5.0
git rev-parse HEAD
git rev-parse "v0.5.0^{}"
git show v0.5.0:package.json
git tag -n
```

Expected type `tag`, equal HEAD and peeled tag hashes, version 0.5.0. If tag already exists, inspect it rather than moving it blindly.

8. Push branch then tag:

```powershell
git push -u origin phase-5-travel-gap
git push origin v0.5.0
```

Expected `[new branch] phase-5-travel-gap -> phase-5-travel-gap` and `[new tag] v0.5.0 -> v0.5.0` on first push.

9. Verify remote publication and bundle:

```powershell
git ls-remote --heads --tags origin
git show v0.5.0:package.json
git rev-parse HEAD
git rev-parse "v0.5.0^{}"
git hash-object --no-filters dist/app.bundle.js
(Get-Item .\dist\app.bundle.js).Length
git rev-parse --show-toplevel
git branch --show-current
git status
git log --oneline
git tag -n
git diff --stat v0.4.0 HEAD
```

Expected remote `refs/heads/phase-5-travel-gap` and `refs/tags/v0.5.0^{}` resolve to the same commit. Tag object hash can differ. Version 0.5.0, bundle `fed55203f4f01af9e5799ec2d082a909fcd5b199` / 14434 bytes, clean working tree. No merge into main. Share actual output for origin verification.

## 10. Assumptions and deviations

- R3 uses one fixed 60-minute threshold, not real-world routing or distance. Strictly less than 60 means 60 is permitted.
- Cities compared by `trim().toLowerCase()`; no fuzzy spelling, geographic aliases, accent normalization or internal whitespace collapsing. Original city text stays unchanged; warning uses trimmed display names.
- Staff identity remains trimmed and case-sensitive according to R1.
- Only adjacent valid visits in an individual staff member's deterministic sorted timeline, across day headings, are compared. Invalid records (including duplicates) are excluded and cannot interrupt adjacency.
- Signed gap in minutes is `(next.startTs - previous.endTs) / 60000`. Zero is insufficient; negative intercity gaps trigger R3 and can also trigger R2. Negative displayed as positive overlap duration with no travel time.
- Both visits receive the same directional warning. Middle visits may have two warnings; ordered by pair chronology. Map is fresh each call; pair detail objects are shared only within that output, never input records.
- R3 warnings do not make records invalid and do not replace R2 or R4 messages. No flagged total/daily summary/filter/status controls implemented.
- R3 analysis is O(n) across already sorted valid visits and O(n) auxiliary storage in worst case; upstream schedule sorting remains O(n log n). No DOM access in R3 module.
- Isolated source used by authorization; direct Git DNS blocked. Report evidence is local only. Full raw TAP and source supplied as files. No real-browser verification and no GitHub write.
- Test changes: 17 new travel unit tests, 1 new UI test; existing sample app/UI/build/version tests extended; no Phase 4 test removed. No change to `index.html`, validator, scheduler, overlap, loader, statusStore, summary, sample dataset or earlier reports.

## 11. Known limitations

Real-browser `file://` startup, upload and rendering remain NOT VERIFIED; VM tests are not a substitute. User Windows working tree and Phase 5 remote publication not verified. City aliases or misspellings may cause false intercity warnings. R3 uses a fixed threshold and adjacent sorted valid visits only, so a non-adjacent overlapping visit is handled by R2 rather than extra R3 comparison. Overlap detection remains worst-case quadratic. Rebuild bundle after JS changes; line endings can alter raw byte hashes. Done/Late, daily summaries, persistence, staff filter and flagged-only toggle remain intentionally unimplemented. Previous reports retain their earlier publication status as requested.

## 12. Next step — Phase 6 (R5 Status and daily summary, v0.6.0)

Base: verified `phase-5-travel-gap`. Target branch `phase-6-status-summary` and annotated `v0.6.0`. NOT STARTED until user says continue.

Planned tasks: verify remote baseline and 126 tests; implement pure status updates and daily summaries; add accessible Done/Late controls for valid visits; determine persistence behavior explicitly before implementation; compute daily total, done, late and flagged, counting each flagged visit once even if it has both warning types; define handling of invalid records and cross-midnight visits in daily totals; integrate state changes and upload replacement; preserve R1/R2/R3/R4 and no-server build; bump versions, test and package.

Planned tests: mark Done/Late, switch/reset status as specified, unknown/invalid ID handling, multiple days and staff, flagged union (no double count), empty/all-invalid input, status transitions, uploads and stale state, reload persistence if chosen, invalid and overnight record summary policy, safe rendering, version and regression. Planned files: `js/statusStore.js`, `js/summary.js`, `js/app.js`, `js/ui.js`, `index.html` if needed, `css/style.css`, related tests, build/version/changelog/README and Phase 6 evidence. Risks: duplicate counting, state leaking across uploads, ambiguous day grouping, browser storage with `file://`, unintended DOM side effects, stale bundle. Mitigate via explicit rules, pure functions, deterministic tests and actual browser checklist. Do not implement staff filter/flagged-only toggle before their authorized phase.

## 13. Checklist

- [x] Verified Phase 4 branch/tag and 36 expected remote file hashes.
- [x] Baseline build and 108 tests pass; bundle unchanged.
- [x] Pure R3 module and strict 60-minute boundary implemented.
- [x] Same staff/different city and adjacent valid visits only.
- [x] Negative, zero, cross-midnight, invalid, equal-start and multiple warnings tested.
- [x] Reciprocal warnings, independent R2/R4, input immutability and upload recalculation verified.
- [x] 126/126 automated tests pass; zero failed/skipped.
- [x] Bundle deterministic and updated, 14,434 bytes; hash recorded.
- [x] Version 0.5.0 consistent; no new dependencies or later-phase features.
- [x] Changed files and full raw TAP listed; exact source provided; manual steps described.
- [ ] Actual browser checks — NOT VERIFIED.
- [ ] Actual Windows working tree — NOT VERIFIED.
- [ ] Local final documentation commit/tag/clean status — see separate post-report Git evidence.
- [ ] Phase 5 branch and annotated v0.5.0 pushed and verified on origin — NOT PUSHED / NOT VERIFIED ON ORIGIN.

STOP. Await user "continue" before Phase 6.
