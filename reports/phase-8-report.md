# Phase 8 — Final review and submission preparation (v1.0.0)

## 1. Summary
All five required Part A features and the optional filters were reviewed against the original assessment. The release version is now 1.0.0 and all 167 baseline and final automated tests passed. The README is an applicant-review draft, not a completed personal declaration: the time estimate, actual time, and personal AI reflection require confirmation. Direct file navigation is blocked in this environment, so real-browser operation is not verified. Local release candidate only; NOT PUSHED / NOT VERIFIED ON ORIGIN.

## 2. Repository details
- Repository: https://github.com/shingjiexun/Jeto-Solvex-Assesment
- Remote Phase 7 branch and v0.7.0 tag identical at `9dd5ef9e5369c7b99074925c8c1ed71935f79711`; Phase 7 is one commit ahead of Phase 6 and zero behind.
- All 46 expected Phase 7 files matched the connector's Git blob SHA-1 values for the pinned remote commit. The local baseline is a separate history, not that remote commit: `75e238454e47f2bd09baed429e6ee6385b05bab6`.
- Local isolated directory `/mnt/data/phase8-work`; branch `phase-8-final-review`.
- Implementation and draft README commit `fdf6e52ac48ff375fb1ee363a3ad64ac2270670b` — Prepare v1.0.0 release and assessment README draft.
- Final report commit and local annotated tag will be recorded separately in Git evidence to avoid self-reference. No remote writes or merge. Direct `git ls-remote` failed: Could not resolve host: github.com; connector verification succeeded.

## 3. What was done
1. Verified published Phase 7 branch/tag and all 46 expected file hashes.
2. Created isolated Phase 8 branch; ran baseline build and 167 tests; verified unchanged baseline bundle.
3. Read the original assessment and reviewed all R1–R5 implementations and supporting tests.
4. Checked sample data equivalence (embedded and JSON file), exact conflict IDs, validity counts and daily totals with a separate Node assertion run.
5. Updated version in package, module and three version-sensitive tests; rebuilt generated bundle. No changes to scheduling or UI business logic.
6. Replaced README with run instructions, requirements matrix, assumptions, AI-use disclosure, provisional verbatim prompts, verified mistake example, verification notes and improvement ideas.
7. Kept prior reports unmodified; corrected Phase 7 file count in this report (46, not 44).
8. Performed a limited source credential-pattern scan (excluding historical reports): no matches; this is not a comprehensive security audit.
9. Retried browser file navigation; blocked by administrator policy. Saved error evidence.
10. Created report and raw TAP evidence for local release candidate; package validation and final Git evidence are separate.

### Requirement traceability
| Requirement | Implementation | Verified sample / test evidence |
|---|---|---|
| R1 staff schedules sorted by start | js/scheduler.js, js/ui.js | Ali 1,2,3; Mei Ling 4,5,6; Ravi 8, plus invalid 7; sorting tests |
| R2 same-staff overlaps | js/overlap.js | IDs 1 and 2; nested, endpoint and midnight tests |
| R3 intercity travel under 60 min | js/travelGap.js | IDs 2 and 3, 30 min; 59/60/61-minute tests |
| R4 invalid records | js/loader.js, js/validator.js | 7 valid / 1 invalid; malformed input, duplicate IDs, dates |
| R5 Done/Late and daily summary | js/statusStore.js, js/summary.js, js/ui.js | Status transitions, daily totals, distinct flags, invalid/undated records |
| Optional filters | js/filters.js | Flagged only: IDs 1,2,3,7; statuses retained; summaries dataset-wide |

Initial daily summary: 2026-12-08 total 6, done 0, late 0, flagged 3; 2026-12-09 total 2, done 0, late 0, flagged 1. Separate Node assertions confirmed sample equivalence, valid count and conflict IDs.

## 4. What was tested
All 167 Phase 7 tests are retained with the three release-version assertions updated to 1.0.0. Existing individual test names and purposes:

| File | Test name | Purpose |
|---|---|---|
| app.test.js | initialization and upload share parsing, validation and schedule rebuilding | Verify initialization and upload share parsing, validation and schedule rebuilding |
| app.test.js | status controls update daily totals, preserve flags and reset on upload or reinitialization | Verify status controls update daily totals, preserve flags and reset on upload or reinitialization |
| app.test.js | combined filters preserve statuses, global totals and original warnings; reset restores all | Verify combined filters preserve statuses, global totals and original warnings; reset restores all |
| app.test.js | upload resets filters and statuses, unassigned works, malformed and empty data disable controls | Verify upload resets filters and statuses, unassigned works, malformed and empty data disable controls |
| build.test.js | deterministic bundle matches fresh build | Verify deterministic bundle matches fresh build |
| build.test.js | classic script has no module statements and parses | Verify classic script has no module statements and parses |
| build.test.js | bundle starts with no fetch and validates embedded sample | Verify bundle starts with no fetch and validates embedded sample |
| build.test.js | HTML uses local classic bundle | Verify html uses local classic bundle |
| build.test.js | duplicate top-level declarations fail build | Verify duplicate top-level declarations fail build |
| filters.test.js | all staff displays all eight sample records | Verify all staff displays all eight sample records |
| filters.test.js | staff options follow schedule order | Verify staff options follow schedule order |
| filters.test.js | one staff displays only matching records | Verify one staff displays only matching records |
| filters.test.js | flagged only counts both conflict types once and includes invalid | Verify flagged only counts both conflict types once and includes invalid |
| filters.test.js | combined filters intersect | Verify combined filters intersect |
| filters.test.js | no match removes empty staff and day headings | Verify no match removes empty staff and day headings |
| filters.test.js | unknown staff does not accidentally select all | Verify unknown staff does not accidentally select all |
| filters.test.js | case-sensitive names stay distinct | Verify case-sensitive names stay distinct |
| filters.test.js | unassigned invalid records are filterable without colliding with staff names | Verify unassigned invalid records are filterable without colliding with staff names |
| filters.test.js | empty schedules produce zero results | Verify empty schedules produce zero results |
| filters.test.js | filtering preserves source arrays, order and conflict maps | Verify filtering preserves source arrays, order and conflict maps |
| filters.test.js | invalid duplicate IDs remain separate visible records | Verify invalid duplicate ids remain separate visible records |
| loader.test.js | valid date and leap day | Verify valid date and leap day |
| loader.test.js | deterministic and increasing timestamps | Verify deterministic and increasing timestamps |
| loader.test.js | sample has eight visits; record 7 has no parse issues | Verify sample has eight visits; record 7 has no parse issues |
| loader.test.js | empty array is valid | Verify empty array is valid |
| loader.test.js | raw unchanged and bad date recorded | Verify raw unchanged and bad date recorded |
| loader.test.js | fetch success | Verify fetch success |
| loader.test.js | network and HTTP failure use matching embedded sample | Verify network and http failure use matching embedded sample |
| loader.test.js | malformed fetched data reports error instead of masking it | Verify malformed fetched data reports error instead of masking it |
| overlap.test.js | sample flags only Ali visits 1 and 2 in both directions | Verify sample flags only ali visits 1 and 2 in both directions |
| overlap.test.js | partial overlap flags both visits regardless of input order | Verify partial overlap flags both visits regardless of input order |
| overlap.test.js | touching endpoints and positive gaps are not conflicts | Verify touching endpoints and positive gaps are not conflicts |
| overlap.test.js | nested non-adjacent visits all conflict with the containing interval | Verify nested non-adjacent visits all conflict with the containing interval |
| overlap.test.js | identical intervals and equal starts flag every pair exactly once | Verify identical intervals and equal starts flag every pair exactly once |
| overlap.test.js | overlap chains do not flag non-overlapping endpoints | Verify overlap chains do not flag non-overlapping endpoints |
| overlap.test.js | different staff and case-distinct staff do not conflict; trimmed names do | Verify different staff and case-distinct staff do not conflict; trimmed names do |
| overlap.test.js | different cities do not prevent same-staff overlap detection | Verify different cities do not prevent same-staff overlap detection |
| overlap.test.js | cross-midnight overlaps are detected across start-date sections | Verify cross-midnight overlaps are detected across start-date sections |
| overlap.test.js | cross-midnight touching and separate dates are not conflicts | Verify cross-midnight touching and separate dates are not conflicts |
| overlap.test.js | invalid records including both duplicate IDs are excluded | Verify invalid records including both duplicate ids are excluded |
| overlap.test.js | empty, single and all-invalid schedules have no overlaps | Verify empty, single and all-invalid schedules have no overlaps |
| overlap.test.js | analysis does not mutate schedules, visit objects or errors | Verify analysis does not mutate schedules, visit objects or errors |
| overlap.test.js | conflict lists are numerically sorted, unique and fresh on every analysis | Verify conflict lists are numerically sorted, unique and fresh on every analysis |
| scheduler.test.js | sample schedules and invalid record 7 | Verify sample schedules and invalid record 7 |
| scheduler.test.js | unsorted input sorts and sorted input remains ordered | Verify unsorted input sorts and sorted input remains ordered |
| scheduler.test.js | start ties use end then id for all six permutations | Verify start ties use end then id for all six permutations |
| scheduler.test.js | dates group and sort across days | Verify dates group and sort across days |
| scheduler.test.js | midnight crossing uses start date and displays end date | Verify midnight crossing uses start date and displays end date |
| scheduler.test.js | staff groups trim names, preserve case, and separate identical times | Verify staff groups trim names, preserve case, and separate identical times |
| scheduler.test.js | staff order compares Unicode code points, not locale or UTF-16 units | Verify staff order compares unicode code points, not locale or utf-16 units |
| scheduler.test.js | invalid staff records retain original order and errors | Verify invalid staff records retain original order and errors |
| scheduler.test.js | missing blank non-string staff and non-object records are unassigned | Verify missing blank non-string staff and non-object records are unassigned |
| scheduler.test.js | duplicate IDs remain invalid in their staff sections | Verify duplicate ids remain invalid in their staff sections |
| scheduler.test.js | all invalid records have no timeline | Verify all invalid records have no timeline |
| scheduler.test.js | single visit and empty input | Verify single visit and empty input |
| scheduler.test.js | scheduler does not mutate input or visit objects | Verify scheduler does not mutate input or visit objects |
| scheduler.test.js | formatting uses fixed UTC timestamps independent of timezone | Verify formatting uses fixed utc timestamps independent of timezone |
| smoke.test.js | Node test runner executes ES modules | Verify node test runner executes es modules |
| statusStore.test.js | status options are exactly Pending, Done and Late and frozen | Verify status options are exactly pending, done and late and frozen |
| statusStore.test.js | valid visits start Pending regardless of uploaded status | Verify valid visits start pending regardless of uploaded status |
| statusStore.test.js | Pending can become Done | Verify pending can become done |
| statusStore.test.js | Pending can become Late | Verify pending can become late |
| statusStore.test.js | Done, Late and Pending replace each other, including repeated changes | Verify done, late and pending replace each other, including repeated changes |
| statusStore.test.js | multiple staff and visit IDs have independent status | Verify multiple staff and visit ids have independent status |
| statusStore.test.js | invalid and unknown IDs cannot receive status | Verify invalid and unknown ids cannot receive status |
| statusStore.test.js | duplicate IDs cannot receive status even if one record otherwise valid | Verify duplicate ids cannot receive status even if one record otherwise valid |
| statusStore.test.js | unsupported status values are rejected without changing state | Verify unsupported status values are rejected without changing state |
| statusStore.test.js | new datasets have independent status stores even with reused IDs | Verify new datasets have independent status stores even with reused ids |
| statusStore.test.js | status changes do not mutate validated input objects | Verify status changes do not mutate validated input objects |
| statusStore.test.js | empty and all-invalid datasets reject updates | Verify empty and all-invalid datasets reject updates |
| summary.test.js | default sample totals include invalid record and distinct overlap and travel flags | Verify default sample totals include invalid record and distinct overlap and travel flags |
| summary.test.js | Done and Late immediately change counts including valid flagged visits | Verify done and late immediately change counts including valid flagged visits |
| summary.test.js | changing status removes old count; Pending is neither Done nor Late | Verify changing status removes old count; pending is neither done nor late |
| summary.test.js | all staff share a daily row and dates are ordered regardless of input order | Verify all staff share a daily row and dates are ordered regardless of input order |
| summary.test.js | UTC start date determines summary even for a midnight crossing | Verify utc start date determines summary even for a midnight crossing |
| summary.test.js | overlap-only, travel-only and dual flags count each record once | Verify overlap-only, travel-only and dual flags count each record once |
| summary.test.js | invalid records with start dates include missing staff and invalid ends | Verify invalid records with start dates include missing staff and invalid ends |
| summary.test.js | invalid records without usable start date go into unknown date bucket | Verify invalid records without usable start date go into unknown date bucket |
| summary.test.js | duplicate IDs count as separate invalid records and cannot contribute status | Verify duplicate ids count as separate invalid records and cannot contribute status |
| summary.test.js | invalid records cannot count as Done or Late even with a supplied status | Verify invalid records cannot count as done or late even with a supplied status |
| summary.test.js | empty dataset produces no dated or undated totals | Verify empty dataset produces no dated or undated totals |
| summary.test.js | all-invalid datasets still produce daily and unknown-date totals | Verify all-invalid datasets still produce daily and unknown-date totals |
| summary.test.js | timestamp zero is a usable date rather than an unknown date | Verify timestamp zero is a usable date rather than an unknown date |
| summary.test.js | summary is repeatable, returns fresh buckets and leaves input and flags unchanged | Verify summary is repeatable, returns fresh buckets and leaves input and flags unchanged |
| summary.test.js | sum of dated and unknown totals equals dataset length with no double counting | Verify sum of dated and unknown totals equals dataset length with no double counting |
| travelGap.test.js | sample flags only Ali visits 2 and 3 for the 30-minute intercity gap | Verify sample flags only ali visits 2 and 3 for the 30-minute intercity gap |
| travelGap.test.js | 30-minute gap flags both visits and ignores input order | Verify 30-minute gap flags both visits and ignores input order |
| travelGap.test.js | 59 minutes is below the travel threshold | Verify 59 minutes is below the travel threshold |
| travelGap.test.js | exactly 60 minutes is allowed | Verify exactly 60 minutes is allowed |
| travelGap.test.js | 61 minutes and longer gaps are allowed | Verify 61 minutes and longer gaps are allowed |
| travelGap.test.js | zero-minute intercity gap is flagged without an overlap | Verify zero-minute intercity gap is flagged without an overlap |
| travelGap.test.js | negative intercity gaps retain independent overlap and travel flags | Verify negative intercity gaps retain independent overlap and travel flags |
| travelGap.test.js | same city including case and whitespace differences has no travel flag | Verify same city including case and whitespace differences has no travel flag |
| travelGap.test.js | different staff and case-distinct staff are separate; trimmed staff names group | Verify different staff and case-distinct staff are separate; trimmed staff names group |
| travelGap.test.js | cross-midnight travel uses actual timestamps including a visit spanning midnight | Verify cross-midnight travel uses actual timestamps including a visit spanning midnight |
| travelGap.test.js | same-staff visits on different dates with a long gap are not flagged | Verify same-staff visits on different dates with a long gap are not flagged |
| travelGap.test.js | invalid records and duplicate IDs do not interrupt consecutive valid visits | Verify invalid records and duplicate ids do not interrupt consecutive valid visits |
| travelGap.test.js | only consecutive visits are compared, not all overlapping pairs | Verify only consecutive visits are compared, not all overlapping pairs |
| travelGap.test.js | middle visit can have two travel warnings in chronological pair order | Verify middle visit can have two travel warnings in chronological pair order |
| travelGap.test.js | equal starts use the existing end-time and ID tie breaks | Verify equal starts use the existing end-time and id tie breaks |
| travelGap.test.js | empty, single and all-invalid schedules have no travel flags | Verify empty, single and all-invalid schedules have no travel flags |
| travelGap.test.js | travel analysis does not mutate input and returns fresh results | Verify travel analysis does not mutate input and returns fresh results |
| ui.test.js | renders sample staff schedules, dates, IDs and invalid error | Verify renders sample staff schedules, dates, ids and invalid error |
| ui.test.js | renders literal HTML-like staff and client text, count grammar, empty and errors | Verify renders literal html-like staff and client text, count grammar, empty and errors |
| ui.test.js | travel warnings use literal city text and distinguish overlap from available time | Verify travel warnings use literal city text and distinguish overlap from available time |
| ui.test.js | daily summary table has labelled columns, sorted dates and a final unknown-date row | Verify daily summary table has labelled columns, sorted dates and a final unknown-date row |
| validator.test.js | valid record passes; unknown field ignored | Verify valid record passes; unknown field ignored |
| validator.test.js | one minute duration valid | Verify one minute duration valid |
| validator.test.js | both dates bad, no chronology error | Verify both dates bad, no chronology error |
| validator.test.js | multiple errors reported | Verify multiple errors reported |
| validator.test.js | input not mutated | Verify input not mutated |
| validator.test.js | sample only id 7 invalid | Verify sample only id 7 invalid |
| validator.test.js | order preserved, mixed counts, empty list | Verify order preserved, mixed counts, empty list |
| version.test.js | package and application versions match SemVer | Verify package and application versions match semver |

All prior 153 tests retained; version assertions updated to 0.7.0 and bundled integration extended. New tests: 12 filter and 2 app tests. Test names generated from source; parameterized tests may appear only once in this table. Full TAP is authoritative.

## 5. Test results
Environment: Node v22.16.0; npm 10.9.2; git version 2.47.3. Commands: `npm run build`, `node --test`.

Baseline build:
```text
> field-visit-planner@0.7.0 build
> node scripts/build.js

Built dist/app.bundle.js (21294 bytes)
```
Baseline TAP summary:
```text
1..167
# tests 167
# suites 0
# pass 167
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 403.6149
```
Baseline bundle hash: `5a8950257cdd9fbc54576b7693ac2c3ff62b5762`; unchanged after build.

Final build:
```text
> field-visit-planner@1.0.0 build
> node scripts/build.js

Built dist/app.bundle.js (21294 bytes)
```
Final results: 167 passed, 0 failed, 0 skipped, 0 cancelled. Bundle SHA-1: `04cb509b1fc8c82e15cb839463fc6426ddb6f542`; 21294 bytes.

| Test file | Pass/total | Result |
|---|---:|---|
| app.test.js | 4/4 | PASS |
| build.test.js | 5/5 | PASS |
| filters.test.js | 12/12 | PASS |
| loader.test.js | 34/34 | PASS |
| overlap.test.js | 14/14 | PASS |
| scheduler.test.js | 14/14 | PASS |
| smoke.test.js | 1/1 | PASS |
| statusStore.test.js | 12/12 | PASS |
| summary.test.js | 15/15 | PASS |
| travelGap.test.js | 17/17 | PASS |
| ui.test.js | 4/4 | PASS |
| validator.test.js | 34/34 | PASS |
| version.test.js | 1/1 | PASS |

Full raw TAP output (also saved in reports/phase-8-test-output.txt):
```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 11.816958
  type: 'test'
  ...
# Subtest: status controls update daily totals, preserve flags and reset on upload or reinitialization
ok 2 - status controls update daily totals, preserve flags and reset on upload or reinitialization
  ---
  duration_ms: 4.973193
  type: 'test'
  ...
# Subtest: combined filters preserve statuses, global totals and original warnings; reset restores all
ok 3 - combined filters preserve statuses, global totals and original warnings; reset restores all
  ---
  duration_ms: 3.310692
  type: 'test'
  ...
# Subtest: upload resets filters and statuses, unassigned works, malformed and empty data disable controls
ok 4 - upload resets filters and statuses, unassigned works, malformed and empty data disable controls
  ---
  duration_ms: 2.18831
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 5 - deterministic bundle matches fresh build
  ---
  duration_ms: 5.039292
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 6 - classic script has no module statements and parses
  ---
  duration_ms: 0.307816
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 7 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 11.104532
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 8 - HTML uses local classic bundle
  ---
  duration_ms: 0.345502
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 9 - duplicate top-level declarations fail build
  ---
  duration_ms: 0.865772
  type: 'test'
  ...
# Subtest: all staff displays all eight sample records
ok 10 - all staff displays all eight sample records
  ---
  duration_ms: 2.859404
  type: 'test'
  ...
# Subtest: staff options follow schedule order
ok 11 - staff options follow schedule order
  ---
  duration_ms: 0.320705
  type: 'test'
  ...
# Subtest: one staff displays only matching records
ok 12 - one staff displays only matching records
  ---
  duration_ms: 0.425971
  type: 'test'
  ...
# Subtest: flagged only counts both conflict types once and includes invalid
ok 13 - flagged only counts both conflict types once and includes invalid
  ---
  duration_ms: 0.416717
  type: 'test'
  ...
# Subtest: combined filters intersect
ok 14 - combined filters intersect
  ---
  duration_ms: 0.396657
  type: 'test'
  ...
# Subtest: no match removes empty staff and day headings
ok 15 - no match removes empty staff and day headings
  ---
  duration_ms: 0.25676
  type: 'test'
  ...
# Subtest: unknown staff does not accidentally select all
ok 16 - unknown staff does not accidentally select all
  ---
  duration_ms: 0.342037
  type: 'test'
  ...
# Subtest: case-sensitive names stay distinct
ok 17 - case-sensitive names stay distinct
  ---
  duration_ms: 0.265623
  type: 'test'
  ...
# Subtest: unassigned invalid records are filterable without colliding with staff names
ok 18 - unassigned invalid records are filterable without colliding with staff names
  ---
  duration_ms: 2.773046
  type: 'test'
  ...
# Subtest: empty schedules produce zero results
ok 19 - empty schedules produce zero results
  ---
  duration_ms: 0.697422
  type: 'test'
  ...
# Subtest: filtering preserves source arrays, order and conflict maps
ok 20 - filtering preserves source arrays, order and conflict maps
  ---
  duration_ms: 0.878491
  type: 'test'
  ...
# Subtest: invalid duplicate IDs remain separate visible records
ok 21 - invalid duplicate IDs remain separate visible records
  ---
  duration_ms: 0.302007
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 22 - valid date and leap day
  ---
  duration_ms: 2.075203
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 23 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.266204
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 24 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.105706
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 25 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.111916
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 26 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.247406
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 27 - reject date "2026-12-08"
  ---
  duration_ms: 0.095041
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 28 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.14176
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 29 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.089372
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 30 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.327856
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 31 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.398991
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 32 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.193317
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 33 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 1.007221
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 34 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.087519
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 35 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.093598
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 36 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.053149
  type: 'test'
  ...
# Subtest: reject date ""
ok 37 - reject date ""
  ---
  duration_ms: 0.044706
  type: 'test'
  ...
# Subtest: reject date "   "
ok 38 - reject date "   "
  ---
  duration_ms: 0.052238
  type: 'test'
  ...
# Subtest: reject date null
ok 39 - reject date null
  ---
  duration_ms: 0.05416
  type: 'test'
  ...
# Subtest: reject date undefined
ok 40 - reject date undefined
  ---
  duration_ms: 0.046559
  type: 'test'
  ...
# Subtest: reject date 123
ok 41 - reject date 123
  ---
  duration_ms: 0.041832
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 42 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.041892
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 43 - deterministic and increasing timestamps
  ---
  duration_ms: 0.174339
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 44 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.369557
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 45 - reject JSON ""
  ---
  duration_ms: 0.095291
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 46 - reject JSON "  "
  ---
  duration_ms: 0.062253
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 47 - reject JSON "{"
  ---
  duration_ms: 0.096883
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 48 - reject JSON "{}"
  ---
  duration_ms: 0.055693
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 49 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.050065
  type: 'test'
  ...
# Subtest: reject JSON null
ok 50 - reject JSON null
  ---
  duration_ms: 0.045868
  type: 'test'
  ...
# Subtest: empty array is valid
ok 51 - empty array is valid
  ---
  duration_ms: 0.10103
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 52 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.366984
  type: 'test'
  ...
# Subtest: fetch success
ok 53 - fetch success
  ---
  duration_ms: 0.270651
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 54 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.737692
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 55 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.181498
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 1 and 2 in both directions
ok 56 - sample flags only Ali visits 1 and 2 in both directions
  ---
  duration_ms: 4.145649
  type: 'test'
  ...
# Subtest: partial overlap flags both visits regardless of input order
ok 57 - partial overlap flags both visits regardless of input order
  ---
  duration_ms: 1.058948
  type: 'test'
  ...
# Subtest: touching endpoints and positive gaps are not conflicts
ok 58 - touching endpoints and positive gaps are not conflicts
  ---
  duration_ms: 0.470377
  type: 'test'
  ...
# Subtest: nested non-adjacent visits all conflict with the containing interval
ok 59 - nested non-adjacent visits all conflict with the containing interval
  ---
  duration_ms: 0.521021
  type: 'test'
  ...
# Subtest: identical intervals and equal starts flag every pair exactly once
ok 60 - identical intervals and equal starts flag every pair exactly once
  ---
  duration_ms: 0.44556
  type: 'test'
  ...
# Subtest: overlap chains do not flag non-overlapping endpoints
ok 61 - overlap chains do not flag non-overlapping endpoints
  ---
  duration_ms: 1.518809
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff do not conflict; trimmed names do
ok 62 - different staff and case-distinct staff do not conflict; trimmed names do
  ---
  duration_ms: 0.476365
  type: 'test'
  ...
# Subtest: different cities do not prevent same-staff overlap detection
ok 63 - different cities do not prevent same-staff overlap detection
  ---
  duration_ms: 1.112617
  type: 'test'
  ...
# Subtest: cross-midnight overlaps are detected across start-date sections
ok 64 - cross-midnight overlaps are detected across start-date sections
  ---
  duration_ms: 2.669783
  type: 'test'
  ...
# Subtest: cross-midnight touching and separate dates are not conflicts
ok 65 - cross-midnight touching and separate dates are not conflicts
  ---
  duration_ms: 0.479691
  type: 'test'
  ...
# Subtest: invalid records including both duplicate IDs are excluded
ok 66 - invalid records including both duplicate IDs are excluded
  ---
  duration_ms: 0.303549
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no overlaps
ok 67 - empty, single and all-invalid schedules have no overlaps
  ---
  duration_ms: 0.136692
  type: 'test'
  ...
# Subtest: analysis does not mutate schedules, visit objects or errors
ok 68 - analysis does not mutate schedules, visit objects or errors
  ---
  duration_ms: 0.466141
  type: 'test'
  ...
# Subtest: conflict lists are numerically sorted, unique and fresh on every analysis
ok 69 - conflict lists are numerically sorted, unique and fresh on every analysis
  ---
  duration_ms: 0.246355
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 70 - sample schedules and invalid record 7
  ---
  duration_ms: 3.583016
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 71 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.331511
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 72 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.380253
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 73 - dates group and sort across days
  ---
  duration_ms: 0.238233
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 74 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.217603
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 75 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 1.113098
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 76 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.280545
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 77 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.278652
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 78 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.680037
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 79 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.7229
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 80 - all invalid records have no timeline
  ---
  duration_ms: 0.281046
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 81 - single visit and empty input
  ---
  duration_ms: 0.180287
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 82 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.544176
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 83 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.184153
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 84 - Node test runner executes ES modules
  ---
  duration_ms: 0.812754
  type: 'test'
  ...
# Subtest: status options are exactly Pending, Done and Late and frozen
ok 85 - status options are exactly Pending, Done and Late and frozen
  ---
  duration_ms: 2.058728
  type: 'test'
  ...
# Subtest: valid visits start Pending regardless of uploaded status
ok 86 - valid visits start Pending regardless of uploaded status
  ---
  duration_ms: 1.070245
  type: 'test'
  ...
# Subtest: Pending can become Done
ok 87 - Pending can become Done
  ---
  duration_ms: 0.332623
  type: 'test'
  ...
# Subtest: Pending can become Late
ok 88 - Pending can become Late
  ---
  duration_ms: 0.214297
  type: 'test'
  ...
# Subtest: Done, Late and Pending replace each other, including repeated changes
ok 89 - Done, Late and Pending replace each other, including repeated changes
  ---
  duration_ms: 0.239294
  type: 'test'
  ...
# Subtest: multiple staff and visit IDs have independent status
ok 90 - multiple staff and visit IDs have independent status
  ---
  duration_ms: 0.299714
  type: 'test'
  ...
# Subtest: invalid and unknown IDs cannot receive status
ok 91 - invalid and unknown IDs cannot receive status
  ---
  duration_ms: 0.365361
  type: 'test'
  ...
# Subtest: duplicate IDs cannot receive status even if one record otherwise valid
ok 92 - duplicate IDs cannot receive status even if one record otherwise valid
  ---
  duration_ms: 0.233326
  type: 'test'
  ...
# Subtest: unsupported status values are rejected without changing state
ok 93 - unsupported status values are rejected without changing state
  ---
  duration_ms: 0.428465
  type: 'test'
  ...
# Subtest: new datasets have independent status stores even with reused IDs
ok 94 - new datasets have independent status stores even with reused IDs
  ---
  duration_ms: 0.58098
  type: 'test'
  ...
# Subtest: status changes do not mutate validated input objects
ok 95 - status changes do not mutate validated input objects
  ---
  duration_ms: 0.528733
  type: 'test'
  ...
# Subtest: empty and all-invalid datasets reject updates
ok 96 - empty and all-invalid datasets reject updates
  ---
  duration_ms: 0.242809
  type: 'test'
  ...
# Subtest: default sample totals include invalid record and distinct overlap and travel flags
ok 97 - default sample totals include invalid record and distinct overlap and travel flags
  ---
  duration_ms: 3.126129
  type: 'test'
  ...
# Subtest: Done and Late immediately change counts including valid flagged visits
ok 98 - Done and Late immediately change counts including valid flagged visits
  ---
  duration_ms: 0.849077
  type: 'test'
  ...
# Subtest: changing status removes old count; Pending is neither Done nor Late
ok 99 - changing status removes old count; Pending is neither Done nor Late
  ---
  duration_ms: 0.406182
  type: 'test'
  ...
# Subtest: all staff share a daily row and dates are ordered regardless of input order
ok 100 - all staff share a daily row and dates are ordered regardless of input order
  ---
  duration_ms: 4.65328
  type: 'test'
  ...
# Subtest: UTC start date determines summary even for a midnight crossing
ok 101 - UTC start date determines summary even for a midnight crossing
  ---
  duration_ms: 0.314305
  type: 'test'
  ...
# Subtest: overlap-only, travel-only and dual flags count each record once
ok 102 - overlap-only, travel-only and dual flags count each record once
  ---
  duration_ms: 0.417609
  type: 'test'
  ...
# Subtest: invalid records with start dates include missing staff and invalid ends
ok 103 - invalid records with start dates include missing staff and invalid ends
  ---
  duration_ms: 0.294055
  type: 'test'
  ...
# Subtest: invalid records without usable start date go into unknown date bucket
ok 104 - invalid records without usable start date go into unknown date bucket
  ---
  duration_ms: 0.21584
  type: 'test'
  ...
# Subtest: duplicate IDs count as separate invalid records and cannot contribute status
ok 105 - duplicate IDs count as separate invalid records and cannot contribute status
  ---
  duration_ms: 0.640088
  type: 'test'
  ...
# Subtest: invalid records cannot count as Done or Late even with a supplied status
ok 106 - invalid records cannot count as Done or Late even with a supplied status
  ---
  duration_ms: 0.589584
  type: 'test'
  ...
# Subtest: empty dataset produces no dated or undated totals
ok 107 - empty dataset produces no dated or undated totals
  ---
  duration_ms: 0.272834
  type: 'test'
  ...
# Subtest: all-invalid datasets still produce daily and unknown-date totals
ok 108 - all-invalid datasets still produce daily and unknown-date totals
  ---
  duration_ms: 0.136412
  type: 'test'
  ...
# Subtest: timestamp zero is a usable date rather than an unknown date
ok 109 - timestamp zero is a usable date rather than an unknown date
  ---
  duration_ms: 0.271472
  type: 'test'
  ...
# Subtest: summary is repeatable, returns fresh buckets and leaves input and flags unchanged
ok 110 - summary is repeatable, returns fresh buckets and leaves input and flags unchanged
  ---
  duration_ms: 0.868947
  type: 'test'
  ...
# Subtest: sum of dated and unknown totals equals dataset length with no double counting
ok 111 - sum of dated and unknown totals equals dataset length with no double counting
  ---
  duration_ms: 0.422976
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
ok 112 - sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
  ---
  duration_ms: 6.897893
  type: 'test'
  ...
# Subtest: 30-minute gap flags both visits and ignores input order
ok 113 - 30-minute gap flags both visits and ignores input order
  ---
  duration_ms: 1.145586
  type: 'test'
  ...
# Subtest: 59 minutes is below the travel threshold
ok 114 - 59 minutes is below the travel threshold
  ---
  duration_ms: 0.421885
  type: 'test'
  ...
# Subtest: exactly 60 minutes is allowed
ok 115 - exactly 60 minutes is allowed
  ---
  duration_ms: 0.64169
  type: 'test'
  ...
# Subtest: 61 minutes and longer gaps are allowed
ok 116 - 61 minutes and longer gaps are allowed
  ---
  duration_ms: 0.656182
  type: 'test'
  ...
# Subtest: zero-minute intercity gap is flagged without an overlap
ok 117 - zero-minute intercity gap is flagged without an overlap
  ---
  duration_ms: 0.710572
  type: 'test'
  ...
# Subtest: negative intercity gaps retain independent overlap and travel flags
ok 118 - negative intercity gaps retain independent overlap and travel flags
  ---
  duration_ms: 0.849318
  type: 'test'
  ...
# Subtest: same city including case and whitespace differences has no travel flag
ok 119 - same city including case and whitespace differences has no travel flag
  ---
  duration_ms: 0.307596
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff are separate; trimmed staff names group
ok 120 - different staff and case-distinct staff are separate; trimmed staff names group
  ---
  duration_ms: 0.552007
  type: 'test'
  ...
# Subtest: cross-midnight travel uses actual timestamps including a visit spanning midnight
ok 121 - cross-midnight travel uses actual timestamps including a visit spanning midnight
  ---
  duration_ms: 0.65511
  type: 'test'
  ...
# Subtest: same-staff visits on different dates with a long gap are not flagged
ok 122 - same-staff visits on different dates with a long gap are not flagged
  ---
  duration_ms: 0.556774
  type: 'test'
  ...
# Subtest: invalid records and duplicate IDs do not interrupt consecutive valid visits
ok 123 - invalid records and duplicate IDs do not interrupt consecutive valid visits
  ---
  duration_ms: 0.490136
  type: 'test'
  ...
# Subtest: only consecutive visits are compared, not all overlapping pairs
ok 124 - only consecutive visits are compared, not all overlapping pairs
  ---
  duration_ms: 0.625556
  type: 'test'
  ...
# Subtest: middle visit can have two travel warnings in chronological pair order
ok 125 - middle visit can have two travel warnings in chronological pair order
  ---
  duration_ms: 0.457217
  type: 'test'
  ...
# Subtest: equal starts use the existing end-time and ID tie breaks
ok 126 - equal starts use the existing end-time and ID tie breaks
  ---
  duration_ms: 0.325462
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no travel flags
ok 127 - empty, single and all-invalid schedules have no travel flags
  ---
  duration_ms: 0.616412
  type: 'test'
  ...
# Subtest: travel analysis does not mutate input and returns fresh results
ok 128 - travel analysis does not mutate input and returns fresh results
  ---
  duration_ms: 0.525929
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 129 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 11.479198
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 130 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 1.202771
  type: 'test'
  ...
# Subtest: travel warnings use literal city text and distinguish overlap from available time
ok 131 - travel warnings use literal city text and distinguish overlap from available time
  ---
  duration_ms: 0.908776
  type: 'test'
  ...
# Subtest: daily summary table has labelled columns, sorted dates and a final unknown-date row
ok 132 - daily summary table has labelled columns, sorted dates and a final unknown-date row
  ---
  duration_ms: 1.295638
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 133 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.941655
  type: 'test'
  ...
# Subtest: missing id
ok 134 - missing id
  ---
  duration_ms: 0.495594
  type: 'test'
  ...
# Subtest: missing staff
ok 135 - missing staff
  ---
  duration_ms: 0.190401
  type: 'test'
  ...
# Subtest: missing client
ok 136 - missing client
  ---
  duration_ms: 0.160728
  type: 'test'
  ...
# Subtest: missing city
ok 137 - missing city
  ---
  duration_ms: 0.288147
  type: 'test'
  ...
# Subtest: missing start
ok 138 - missing start
  ---
  duration_ms: 0.261277
  type: 'test'
  ...
# Subtest: missing end
ok 139 - missing end
  ---
  duration_ms: 0.229469
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 140 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.919081
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 141 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.442095
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 142 - client : EMPTY_FIELD
  ---
  duration_ms: 0.651004
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 143 - city   : EMPTY_FIELD
  ---
  duration_ms: 1.38456
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 144 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.127799
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 145 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.092427
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 146 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.081811
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 147 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.073769
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 148 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.187707
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 149 - start bad: INVALID_DATE
  ---
  duration_ms: 0.157934
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 150 - end bad: INVALID_DATE
  ---
  duration_ms: 0.104414
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 151 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.098866
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 152 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.10157
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 153 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.110443
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 154 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.098446
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 155 - one minute duration valid
  ---
  duration_ms: 0.171394
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 156 - both dates bad, no chronology error
  ---
  duration_ms: 0.163873
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 157 - multiple errors reported
  ---
  duration_ms: 0.140408
  type: 'test'
  ...
# Subtest: invalid record null
ok 158 - invalid record null
  ---
  duration_ms: 0.137724
  type: 'test'
  ...
# Subtest: invalid record []
ok 159 - invalid record []
  ---
  duration_ms: 0.089924
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 160 - invalid record "text"
  ---
  duration_ms: 0.078216
  type: 'test'
  ...
# Subtest: invalid record 12
ok 161 - invalid record 12
  ---
  duration_ms: 0.084835
  type: 'test'
  ...
# Subtest: input not mutated
ok 162 - input not mutated
  ---
  duration_ms: 0.410648
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 163 - sample only id 7 invalid
  ---
  duration_ms: 0.494953
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 164 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.304931
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 165 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.18915
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 166 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.235779
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 167 - package and application versions match SemVer
  ---
  duration_ms: 1.111436
  type: 'test'
  ...
1..167
# tests 167
# suites 0
# pass 167
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 421.822472
```

## 6. Failures and fixes
- Automated tests: none failed during Phase 8.
- Real browser: Chromium refused `file://` navigation with `net::ERR_BLOCKED_BY_ADMINISTRATOR`. No browser interaction, screenshots or layout verification were completed. The VM/fake-DOM tests do not establish real-browser operation.
- Direct Git network: DNS lookup failed; GitHub connector read verification used instead.
- Historical report count error: Phase 7 said 44 files; actual tracked baseline is 46. Verified via `git ls-files` and remote blob comparisons. Earlier reports left unchanged.
- Missing personal information: original time estimate, actual time spent, and applicant's own AI-use/reflection confirmation. README explicitly labels these fields; no fabricated values.

## 7. Changes by file
| File | Action | Purpose | Commit |
|---|---|---|---|
| `CHANGELOG.md` | Modified | Release entry for 1.0.0 | `fdf6e52` |
| `README.md` | Modified | Run instructions, requirements, limitations, AI-use evidence and applicant completion fields | `fdf6e52` |
| `dist/app.bundle.js` | Modified | Generated bundle with new version | `fdf6e52` |
| `js/version.js` | Modified | Set 1.0.0 | `fdf6e52` |
| `package.json` | Modified | Set 1.0.0 | `fdf6e52` |
| `tests/build.test.js` | Modified | Expect v1.0.0 in classic bundle | `fdf6e52` |
| `tests/ui.test.js` | Modified | Expect v1.0.0 in footer | `fdf6e52` |
| `tests/version.test.js` | Modified | Check package/module/bundle release consistency | `fdf6e52` |
| `reports/phase-8-report.md` | Created | Final review report | Report commit (external Git evidence) |
| `reports/phase-8-test-output.txt` | Created | Full raw TAP | Report commit (external Git evidence) |

Implementation diff stats (before report commit):
```text
CHANGELOG.md          |  6 ++++
 README.md             | 91 +++++++++++++++++++++++++++++++++++++++++++--------
 dist/app.bundle.js    |  2 +-
 js/version.js         |  2 +-
 package.json          |  2 +-
 tests/build.test.js   |  2 +-
 tests/ui.test.js      |  2 +-
 tests/version.test.js |  2 +-
 8 files changed, 89 insertions(+), 20 deletions(-)
```

## 8. Files
46 baseline + 2 new = 48 expected tracked files. Eight modified, two added, no deletions. ZIP contains only these ten changed files, with repository-relative paths. Full path list (M = modified, A = added):
```text
.gitignore
CHANGELOG.md [M]
README.md [M]
css/style.css
data/visits.json
dist/app.bundle.js [M]
index.html
js/app.js
js/filters.js
js/loader.js
js/overlap.js
js/scheduler.js
js/statusStore.js
js/summary.js
js/travelGap.js
js/ui.js
js/validator.js
js/version.js [M]
package.json [M]
reports/phase-1-report.md
reports/phase-2-report.md
reports/phase-3-report.md
reports/phase-3-test-output.txt
reports/phase-4-report.md
reports/phase-4-test-output.txt
reports/phase-5-report.md
reports/phase-5-test-output.txt
reports/phase-6-report.md
reports/phase-6-test-output.txt
reports/phase-7-report.md
reports/phase-7-test-output.txt
reports/phase-8-report.md [A]
reports/phase-8-test-output.txt [A]
scripts/build.js
test-support/dom.js
tests/app.test.js
tests/build.test.js [M]
tests/filters.test.js
tests/loader.test.js
tests/overlap.test.js
tests/scheduler.test.js
tests/smoke.test.js
tests/statusStore.test.js
tests/summary.test.js
tests/travelGap.test.js
tests/ui.test.js [M]
tests/validator.test.js
tests/version.test.js [M]
```

## 9. Manual verification — NOT VERIFIED
Before submission, open index.html directly in the intended browser, with a file:/// URL. Check sample counts (8, 7 valid, 1 invalid), staff order, overlap IDs 1/2, travel IDs 2/3, invalid ID 7, daily totals, version v1.0.0. Change ID 2 to Done and then Late, verify the summary updates and warnings remain. Select Ali, Mei Ling, Ravi, and All staff; flagged-only should display four records; combined Mei Ling and flagged-only should show no matches. Reset filters without resetting status. Upload previous manual JSON datasets, malformed JSON, [] and a dataset with missing staff/duplicate IDs. Check keyboard access and 375px layout, console errors, and no external network requests. Reload and confirm status resets. Mark actual results yourself.

## 10. Assumptions and deviations
- No new business logic. All previously documented rules remain unchanged: half-open overlap intervals; consecutive valid intercity visits under 60 minutes; city case normalization; UTC as a wall-clock representation; invalid records retained; status in memory; full-dataset summary; presentation-only filters.
- Chosen provisional prompts are exact user messages, not a claim about the applicant's own ranking. Applicant must confirm or replace them.
- The version is a local release candidate with README completion fields; do not push/tag the final submission on the Windows repository until personal fields are completed and browser checks are performed.
- Isolated commit hashes differ from the actual Windows repository. Prior reports not edited. No new dependency or remote write.

## 11. Known limitations
Real browser startup/interaction/layout and Windows working tree unverified. The GitHub remote final branch/tag unverified because not pushed by this workflow. No persistent status or filters. Fixed 60-minute threshold, no city alias matching or actual route estimation. Worst-case overlap pair analysis is quadratic. Custom bundler supports this project's limited module syntax. Positive integer IDs are assumed to be representable safely in JavaScript; no distinct arbitrary-precision ID support. No exhaustive secret scan or security audit.

## 12. Next steps — final submission, not another development phase
Complete README's actual estimate/time and applicant-owned AI reflections. Verify actual browser on Windows, rebuild and test. Commit the final code and reports on phase-8-final-review, then create annotated v1.0.0 and push only after final review. Do not merge automatically. The original assessment requires a code link or ZIP, one separate document containing Parts B/C/D, and full AI chat history (including failed attempts). These additional deliverables are not prepared in Phase 8. The PDF requests that the assessment not be shared; keep access restricted to reviewers. Deadline is Thursday, 3 December 2026 at 9:00 p.m. Malaysia time.

## 13. Checklist
- [x] All 46 expected Phase 7 file hashes matched remote.
- [x] Baseline build and 167 tests passed; bundle unchanged.
- [x] R1–R5 reviewed against original assessment.
- [x] Version updated; final build and 167 tests passed.
- [x] Sample equivalence and expected conflict IDs checked separately.
- [x] README draft and improvements documented.
- [x] Full raw TAP output saved; earlier reports preserved.
- [x] Browser failure disclosed.
- [ ] Actual browser verification.
- [ ] Personal time and AI reflections confirmed by applicant.
- [ ] Windows working tree verified and final branch/tag pushed.
- [ ] Parts B, C and D document completed.
- [ ] Full AI chat history prepared and submitted.

Local final commit and tag evidence, package verification output and final file hashes accompany this report. Status: technically complete release candidate, NOT submission-ready until the remaining items above are addressed.
