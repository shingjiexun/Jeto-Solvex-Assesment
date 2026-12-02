## 1. Summary
Phase 7 adds staff and flagged-only schedule filters, a reset action and explicit visible-record counts. Filters do not change the underlying dataset, status state, conflicts or daily summary totals. The application remains dependency-free and uses the classic offline bundle. All 153 baseline and 167 final automated tests passed; real-browser navigation was blocked by administrator policy. Target release v0.7.0; complete locally, NOT PUSHED / NOT VERIFIED ON ORIGIN.

## 2. Repository details
Repository: https://github.com/shingjiexun/Jeto-Solvex-Assesment. Remote Phase 6 branch and tag point to `8392279a0565b99e875a25da79ab68cb5ff2ea5e`; all 42 expected files matched the isolated Phase 6 copy by Git blob hash. Direct Git ls-remote failed with DNS resolution; the connector confirmed remote refs and file hashes. Local working copy `/mnt/data/phase7-work`, base `phase-6-status-summary`, new branch `phase-7-integration-ui`. Local baseline commit `598740b27b9d18f0f72b64aede24103303f558ac`, implementation commit `1e968c911b16978775b7e0c582ce7df03f7d4330` (both isolated, not user's repo). Report commit and local annotated tag are created after this report; their hashes are in separate Git evidence to avoid self-reference. No merge or remote writes. Remote Phase 7 branch/tag NOT PUSHED / NOT VERIFIED ON ORIGIN.

## 3. What was done
1. Compared 42 baseline files and verified Phase 6 branch/tag.
2. Ran baseline build and 153 tests; bundle unchanged.
3. Created isolated Phase 7 branch.
4. Implemented pure staff/flagged filtering and collision-safe selector values.
5. Included invalid and unassigned records, removed empty groups/dates, preserved original order.
6. Added controls, reset action, visible count and explicit full-dataset summary wording.
7. Preserved statuses and full conflict maps across filters; reset on upload.
8. Improved responsive CSS and focus indicators; retained safe textContent rendering.
9. Added 12 pure filter tests and 2 integration tests; extended offline test and version assertions.
10. Bumped version, rebuilt, tested, and prepared root-relative changed-files delivery.

## 4. What was tested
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
Commands: `npm run build`, `node --test`. Node v22.16.0. Baseline 153/153; final 167/167; no failed, skipped, cancelled or TODO tests. Baseline bundle hash `31cfb82d0199a375d53d3e18f9d434412dddedce` unchanged. Final bundle 21294 bytes, Git blob SHA-1 `5a8950257cdd9fbc54576b7693ac2c3ff62b5762`.

| Test | Result | Notes |
|---|---|---|
| Baseline build and regression | PASS | 153/153 |
| First implementation run | PASS | 153/153 |
| Final build and test | PASS | 167/167 |
| Browser file navigation | NOT VERIFIED | ERR_BLOCKED_BY_ADMINISTRATOR |

Actual baseline build:
```text

> field-visit-planner@0.6.0 build
> node scripts/build.js

Built dist/app.bundle.js (18024 bytes)
```
Baseline TAP summary:
```text
1..153
# tests 153
# suites 0
# pass 153
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 368.997533
```
Final build:
```text

> field-visit-planner@0.7.0 build
> node scripts/build.js

Built dist/app.bundle.js (21294 bytes)
```
Full raw final TAP (also in reports/phase-7-test-output.txt):
```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 7.005272
  type: 'test'
  ...
# Subtest: status controls update daily totals, preserve flags and reset on upload or reinitialization
ok 2 - status controls update daily totals, preserve flags and reset on upload or reinitialization
  ---
  duration_ms: 3.554413
  type: 'test'
  ...
# Subtest: combined filters preserve statuses, global totals and original warnings; reset restores all
ok 3 - combined filters preserve statuses, global totals and original warnings; reset restores all
  ---
  duration_ms: 1.367314
  type: 'test'
  ...
# Subtest: upload resets filters and statuses, unassigned works, malformed and empty data disable controls
ok 4 - upload resets filters and statuses, unassigned works, malformed and empty data disable controls
  ---
  duration_ms: 1.623434
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 5 - deterministic bundle matches fresh build
  ---
  duration_ms: 3.595584
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 6 - classic script has no module statements and parses
  ---
  duration_ms: 0.235148
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 7 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 8.403733
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 8 - HTML uses local classic bundle
  ---
  duration_ms: 0.278663
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 9 - duplicate top-level declarations fail build
  ---
  duration_ms: 0.93262
  type: 'test'
  ...
# Subtest: all staff displays all eight sample records
ok 10 - all staff displays all eight sample records
  ---
  duration_ms: 1.662512
  type: 'test'
  ...
# Subtest: staff options follow schedule order
ok 11 - staff options follow schedule order
  ---
  duration_ms: 0.15567
  type: 'test'
  ...
# Subtest: one staff displays only matching records
ok 12 - one staff displays only matching records
  ---
  duration_ms: 0.145044
  type: 'test'
  ...
# Subtest: flagged only counts both conflict types once and includes invalid
ok 13 - flagged only counts both conflict types once and includes invalid
  ---
  duration_ms: 0.189931
  type: 'test'
  ...
# Subtest: combined filters intersect
ok 14 - combined filters intersect
  ---
  duration_ms: 0.165845
  type: 'test'
  ...
# Subtest: no match removes empty staff and day headings
ok 15 - no match removes empty staff and day headings
  ---
  duration_ms: 0.121089
  type: 'test'
  ...
# Subtest: unknown staff does not accidentally select all
ok 16 - unknown staff does not accidentally select all
  ---
  duration_ms: 0.148791
  type: 'test'
  ...
# Subtest: case-sensitive names stay distinct
ok 17 - case-sensitive names stay distinct
  ---
  duration_ms: 0.079337
  type: 'test'
  ...
# Subtest: unassigned invalid records are filterable without colliding with staff names
ok 18 - unassigned invalid records are filterable without colliding with staff names
  ---
  duration_ms: 1.336189
  type: 'test'
  ...
# Subtest: empty schedules produce zero results
ok 19 - empty schedules produce zero results
  ---
  duration_ms: 0.313904
  type: 'test'
  ...
# Subtest: filtering preserves source arrays, order and conflict maps
ok 20 - filtering preserves source arrays, order and conflict maps
  ---
  duration_ms: 0.528332
  type: 'test'
  ...
# Subtest: invalid duplicate IDs remain separate visible records
ok 21 - invalid duplicate IDs remain separate visible records
  ---
  duration_ms: 0.165785
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 22 - valid date and leap day
  ---
  duration_ms: 1.428175
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 23 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.191473
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 24 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.075111
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 25 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.106087
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 26 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.167838
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 27 - reject date "2026-12-08"
  ---
  duration_ms: 0.096663
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 28 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.209571
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 29 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.073799
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 30 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.2089
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 31 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.268017
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 32 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.188679
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 33 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 0.067479
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 34 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.074811
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 35 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.289368
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 36 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.044646
  type: 'test'
  ...
# Subtest: reject date ""
ok 37 - reject date ""
  ---
  duration_ms: 0.032899
  type: 'test'
  ...
# Subtest: reject date "   "
ok 38 - reject date "   "
  ---
  duration_ms: 0.029373
  type: 'test'
  ...
# Subtest: reject date null
ok 39 - reject date null
  ---
  duration_ms: 0.106468
  type: 'test'
  ...
# Subtest: reject date undefined
ok 40 - reject date undefined
  ---
  duration_ms: 0.043925
  type: 'test'
  ...
# Subtest: reject date 123
ok 41 - reject date 123
  ---
  duration_ms: 0.030465
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 42 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.031647
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 43 - deterministic and increasing timestamps
  ---
  duration_ms: 0.211223
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 44 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.253145
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 45 - reject JSON ""
  ---
  duration_ms: 0.055021
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 46 - reject JSON "  "
  ---
  duration_ms: 0.032969
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 47 - reject JSON "{"
  ---
  duration_ms: 0.066459
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 48 - reject JSON "{}"
  ---
  duration_ms: 0.03377
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 49 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.030505
  type: 'test'
  ...
# Subtest: reject JSON null
ok 50 - reject JSON null
  ---
  duration_ms: 0.211303
  type: 'test'
  ...
# Subtest: empty array is valid
ok 51 - empty array is valid
  ---
  duration_ms: 0.088722
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 52 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.373293
  type: 'test'
  ...
# Subtest: fetch success
ok 53 - fetch success
  ---
  duration_ms: 0.27038
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 54 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.772514
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 55 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.208489
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 1 and 2 in both directions
ok 56 - sample flags only Ali visits 1 and 2 in both directions
  ---
  duration_ms: 2.460353
  type: 'test'
  ...
# Subtest: partial overlap flags both visits regardless of input order
ok 57 - partial overlap flags both visits regardless of input order
  ---
  duration_ms: 0.51345
  type: 'test'
  ...
# Subtest: touching endpoints and positive gaps are not conflicts
ok 58 - touching endpoints and positive gaps are not conflicts
  ---
  duration_ms: 0.192945
  type: 'test'
  ...
# Subtest: nested non-adjacent visits all conflict with the containing interval
ok 59 - nested non-adjacent visits all conflict with the containing interval
  ---
  duration_ms: 0.325992
  type: 'test'
  ...
# Subtest: identical intervals and equal starts flag every pair exactly once
ok 60 - identical intervals and equal starts flag every pair exactly once
  ---
  duration_ms: 0.226486
  type: 'test'
  ...
# Subtest: overlap chains do not flag non-overlapping endpoints
ok 61 - overlap chains do not flag non-overlapping endpoints
  ---
  duration_ms: 0.166366
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff do not conflict; trimmed names do
ok 62 - different staff and case-distinct staff do not conflict; trimmed names do
  ---
  duration_ms: 0.939471
  type: 'test'
  ...
# Subtest: different cities do not prevent same-staff overlap detection
ok 63 - different cities do not prevent same-staff overlap detection
  ---
  duration_ms: 0.226906
  type: 'test'
  ...
# Subtest: cross-midnight overlaps are detected across start-date sections
ok 64 - cross-midnight overlaps are detected across start-date sections
  ---
  duration_ms: 0.875676
  type: 'test'
  ...
# Subtest: cross-midnight touching and separate dates are not conflicts
ok 65 - cross-midnight touching and separate dates are not conflicts
  ---
  duration_ms: 0.332652
  type: 'test'
  ...
# Subtest: invalid records including both duplicate IDs are excluded
ok 66 - invalid records including both duplicate IDs are excluded
  ---
  duration_ms: 0.268988
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no overlaps
ok 67 - empty, single and all-invalid schedules have no overlaps
  ---
  duration_ms: 0.134239
  type: 'test'
  ...
# Subtest: analysis does not mutate schedules, visit objects or errors
ok 68 - analysis does not mutate schedules, visit objects or errors
  ---
  duration_ms: 0.315517
  type: 'test'
  ...
# Subtest: conflict lists are numerically sorted, unique and fresh on every analysis
ok 69 - conflict lists are numerically sorted, unique and fresh on every analysis
  ---
  duration_ms: 0.272444
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 70 - sample schedules and invalid record 7
  ---
  duration_ms: 3.620952
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 71 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.289288
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 72 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.346403
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 73 - dates group and sort across days
  ---
  duration_ms: 0.244553
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 74 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.21651
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 75 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 1.013861
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 76 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.538697
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 77 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.575271
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 78 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.549824
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 79 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.416356
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 80 - all invalid records have no timeline
  ---
  duration_ms: 0.241899
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 81 - single visit and empty input
  ---
  duration_ms: 0.127909
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 82 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.315898
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 83 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.138896
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 84 - Node test runner executes ES modules
  ---
  duration_ms: 0.661479
  type: 'test'
  ...
# Subtest: status options are exactly Pending, Done and Late and frozen
ok 85 - status options are exactly Pending, Done and Late and frozen
  ---
  duration_ms: 1.413543
  type: 'test'
  ...
# Subtest: valid visits start Pending regardless of uploaded status
ok 86 - valid visits start Pending regardless of uploaded status
  ---
  duration_ms: 0.524256
  type: 'test'
  ...
# Subtest: Pending can become Done
ok 87 - Pending can become Done
  ---
  duration_ms: 0.265183
  type: 'test'
  ...
# Subtest: Pending can become Late
ok 88 - Pending can become Late
  ---
  duration_ms: 0.166877
  type: 'test'
  ...
# Subtest: Done, Late and Pending replace each other, including repeated changes
ok 89 - Done, Late and Pending replace each other, including repeated changes
  ---
  duration_ms: 0.140008
  type: 'test'
  ...
# Subtest: multiple staff and visit IDs have independent status
ok 90 - multiple staff and visit IDs have independent status
  ---
  duration_ms: 0.199015
  type: 'test'
  ...
# Subtest: invalid and unknown IDs cannot receive status
ok 91 - invalid and unknown IDs cannot receive status
  ---
  duration_ms: 0.253936
  type: 'test'
  ...
# Subtest: duplicate IDs cannot receive status even if one record otherwise valid
ok 92 - duplicate IDs cannot receive status even if one record otherwise valid
  ---
  duration_ms: 0.15559
  type: 'test'
  ...
# Subtest: unsupported status values are rejected without changing state
ok 93 - unsupported status values are rejected without changing state
  ---
  duration_ms: 0.268017
  type: 'test'
  ...
# Subtest: new datasets have independent status stores even with reused IDs
ok 94 - new datasets have independent status stores even with reused IDs
  ---
  duration_ms: 0.334886
  type: 'test'
  ...
# Subtest: status changes do not mutate validated input objects
ok 95 - status changes do not mutate validated input objects
  ---
  duration_ms: 0.4388
  type: 'test'
  ...
# Subtest: empty and all-invalid datasets reject updates
ok 96 - empty and all-invalid datasets reject updates
  ---
  duration_ms: 0.976276
  type: 'test'
  ...
# Subtest: default sample totals include invalid record and distinct overlap and travel flags
ok 97 - default sample totals include invalid record and distinct overlap and travel flags
  ---
  duration_ms: 3.024208
  type: 'test'
  ...
# Subtest: Done and Late immediately change counts including valid flagged visits
ok 98 - Done and Late immediately change counts including valid flagged visits
  ---
  duration_ms: 0.529194
  type: 'test'
  ...
# Subtest: changing status removes old count; Pending is neither Done nor Late
ok 99 - changing status removes old count; Pending is neither Done nor Late
  ---
  duration_ms: 0.250361
  type: 'test'
  ...
# Subtest: all staff share a daily row and dates are ordered regardless of input order
ok 100 - all staff share a daily row and dates are ordered regardless of input order
  ---
  duration_ms: 1.098336
  type: 'test'
  ...
# Subtest: UTC start date determines summary even for a midnight crossing
ok 101 - UTC start date determines summary even for a midnight crossing
  ---
  duration_ms: 0.215449
  type: 'test'
  ...
# Subtest: overlap-only, travel-only and dual flags count each record once
ok 102 - overlap-only, travel-only and dual flags count each record once
  ---
  duration_ms: 0.293645
  type: 'test'
  ...
# Subtest: invalid records with start dates include missing staff and invalid ends
ok 103 - invalid records with start dates include missing staff and invalid ends
  ---
  duration_ms: 0.602261
  type: 'test'
  ...
# Subtest: invalid records without usable start date go into unknown date bucket
ok 104 - invalid records without usable start date go into unknown date bucket
  ---
  duration_ms: 0.210682
  type: 'test'
  ...
# Subtest: duplicate IDs count as separate invalid records and cannot contribute status
ok 105 - duplicate IDs count as separate invalid records and cannot contribute status
  ---
  duration_ms: 0.651444
  type: 'test'
  ...
# Subtest: invalid records cannot count as Done or Late even with a supplied status
ok 106 - invalid records cannot count as Done or Late even with a supplied status
  ---
  duration_ms: 0.3652
  type: 'test'
  ...
# Subtest: empty dataset produces no dated or undated totals
ok 107 - empty dataset produces no dated or undated totals
  ---
  duration_ms: 0.152716
  type: 'test'
  ...
# Subtest: all-invalid datasets still produce daily and unknown-date totals
ok 108 - all-invalid datasets still produce daily and unknown-date totals
  ---
  duration_ms: 0.170733
  type: 'test'
  ...
# Subtest: timestamp zero is a usable date rather than an unknown date
ok 109 - timestamp zero is a usable date rather than an unknown date
  ---
  duration_ms: 0.306314
  type: 'test'
  ...
# Subtest: summary is repeatable, returns fresh buckets and leaves input and flags unchanged
ok 110 - summary is repeatable, returns fresh buckets and leaves input and flags unchanged
  ---
  duration_ms: 0.588101
  type: 'test'
  ...
# Subtest: sum of dated and unknown totals equals dataset length with no double counting
ok 111 - sum of dated and unknown totals equals dataset length with no double counting
  ---
  duration_ms: 0.233857
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
ok 112 - sample flags only Ali visits 2 and 3 for the 30-minute intercity gap
  ---
  duration_ms: 3.645128
  type: 'test'
  ...
# Subtest: 30-minute gap flags both visits and ignores input order
ok 113 - 30-minute gap flags both visits and ignores input order
  ---
  duration_ms: 0.650403
  type: 'test'
  ...
# Subtest: 59 minutes is below the travel threshold
ok 114 - 59 minutes is below the travel threshold
  ---
  duration_ms: 0.244733
  type: 'test'
  ...
# Subtest: exactly 60 minutes is allowed
ok 115 - exactly 60 minutes is allowed
  ---
  duration_ms: 0.222289
  type: 'test'
  ...
# Subtest: 61 minutes and longer gaps are allowed
ok 116 - 61 minutes and longer gaps are allowed
  ---
  duration_ms: 1.044928
  type: 'test'
  ...
# Subtest: zero-minute intercity gap is flagged without an overlap
ok 117 - zero-minute intercity gap is flagged without an overlap
  ---
  duration_ms: 0.281798
  type: 'test'
  ...
# Subtest: negative intercity gaps retain independent overlap and travel flags
ok 118 - negative intercity gaps retain independent overlap and travel flags
  ---
  duration_ms: 0.384119
  type: 'test'
  ...
# Subtest: same city including case and whitespace differences has no travel flag
ok 119 - same city including case and whitespace differences has no travel flag
  ---
  duration_ms: 0.375366
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff are separate; trimmed staff names group
ok 120 - different staff and case-distinct staff are separate; trimmed staff names group
  ---
  duration_ms: 0.497437
  type: 'test'
  ...
# Subtest: cross-midnight travel uses actual timestamps including a visit spanning midnight
ok 121 - cross-midnight travel uses actual timestamps including a visit spanning midnight
  ---
  duration_ms: 0.563865
  type: 'test'
  ...
# Subtest: same-staff visits on different dates with a long gap are not flagged
ok 122 - same-staff visits on different dates with a long gap are not flagged
  ---
  duration_ms: 0.253586
  type: 'test'
  ...
# Subtest: invalid records and duplicate IDs do not interrupt consecutive valid visits
ok 123 - invalid records and duplicate IDs do not interrupt consecutive valid visits
  ---
  duration_ms: 0.309819
  type: 'test'
  ...
# Subtest: only consecutive visits are compared, not all overlapping pairs
ok 124 - only consecutive visits are compared, not all overlapping pairs
  ---
  duration_ms: 0.257131
  type: 'test'
  ...
# Subtest: middle visit can have two travel warnings in chronological pair order
ok 125 - middle visit can have two travel warnings in chronological pair order
  ---
  duration_ms: 0.423958
  type: 'test'
  ...
# Subtest: equal starts use the existing end-time and ID tie breaks
ok 126 - equal starts use the existing end-time and ID tie breaks
  ---
  duration_ms: 0.395676
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no travel flags
ok 127 - empty, single and all-invalid schedules have no travel flags
  ---
  duration_ms: 0.191914
  type: 'test'
  ...
# Subtest: travel analysis does not mutate input and returns fresh results
ok 128 - travel analysis does not mutate input and returns fresh results
  ---
  duration_ms: 0.461203
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 129 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 4.725277
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 130 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 1.012259
  type: 'test'
  ...
# Subtest: travel warnings use literal city text and distinguish overlap from available time
ok 131 - travel warnings use literal city text and distinguish overlap from available time
  ---
  duration_ms: 0.437297
  type: 'test'
  ...
# Subtest: daily summary table has labelled columns, sorted dates and a final unknown-date row
ok 132 - daily summary table has labelled columns, sorted dates and a final unknown-date row
  ---
  duration_ms: 0.699365
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 133 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.685235
  type: 'test'
  ...
# Subtest: missing id
ok 134 - missing id
  ---
  duration_ms: 0.487672
  type: 'test'
  ...
# Subtest: missing staff
ok 135 - missing staff
  ---
  duration_ms: 0.16178
  type: 'test'
  ...
# Subtest: missing client
ok 136 - missing client
  ---
  duration_ms: 0.136542
  type: 'test'
  ...
# Subtest: missing city
ok 137 - missing city
  ---
  duration_ms: 0.237662
  type: 'test'
  ...
# Subtest: missing start
ok 138 - missing start
  ---
  duration_ms: 0.18263
  type: 'test'
  ...
# Subtest: missing end
ok 139 - missing end
  ---
  duration_ms: 0.183833
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 140 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.809068
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 141 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.393333
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 142 - client : EMPTY_FIELD
  ---
  duration_ms: 0.45278
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 143 - city   : EMPTY_FIELD
  ---
  duration_ms: 0.971338
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 144 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.110343
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 145 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.088712
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 146 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.079058
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 147 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.084926
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 148 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.183993
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 149 - start bad: INVALID_DATE
  ---
  duration_ms: 0.113618
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 150 - end bad: INVALID_DATE
  ---
  duration_ms: 0.093137
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 151 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.086969
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 152 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.085777
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 153 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.074801
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 154 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.070885
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 155 - one minute duration valid
  ---
  duration_ms: 0.101791
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 156 - both dates bad, no chronology error
  ---
  duration_ms: 0.110463
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 157 - multiple errors reported
  ---
  duration_ms: 0.158064
  type: 'test'
  ...
# Subtest: invalid record null
ok 158 - invalid record null
  ---
  duration_ms: 0.116813
  type: 'test'
  ...
# Subtest: invalid record []
ok 159 - invalid record []
  ---
  duration_ms: 0.082132
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 160 - invalid record "text"
  ---
  duration_ms: 0.076092
  type: 'test'
  ...
# Subtest: invalid record 12
ok 161 - invalid record 12
  ---
  duration_ms: 0.078686
  type: 'test'
  ...
# Subtest: input not mutated
ok 162 - input not mutated
  ---
  duration_ms: 0.33776
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 163 - sample only id 7 invalid
  ---
  duration_ms: 0.486009
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 164 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.255708
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 165 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.145906
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 166 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.29716
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 167 - package and application versions match SemVer
  ---
  duration_ms: 1.366233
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
# duration_ms 335.980478
```

## 6. Failures and fixes
No automated test failures. Direct Git access failed DNS resolution, so used the connector and verified local copy. Chromium failed navigating to the local index.html with `net::ERR_BLOCKED_BY_ADMINISTRATOR`; no browser checks passed and no bypass was attempted. Windows verification remains outstanding.

## 7. Changes by file
| File | Action | Purpose | Isolated commit |
|---|---|---|---|
| `CHANGELOG.md` | Modified | Release notes | 1e968c9 |
| `README.md` | Modified | Document filters | 1e968c9 |
| `css/style.css` | Modified | Responsive and focus styles | 1e968c9 |
| `dist/app.bundle.js` | Modified | Generated bundle | 1e968c9 |
| `index.html` | Modified | Accessible filter controls | 1e968c9 |
| `js/app.js` | Modified | Filter event wiring and dataset state | 1e968c9 |
| `js/filters.js` | New | Pure filter logic | 1e968c9 |
| `js/ui.js` | Modified | Filter options and schedule rendering | 1e968c9 |
| `js/version.js` | Modified | Version | 1e968c9 |
| `package.json` | Modified | Version | 1e968c9 |
| `reports/phase-7-report.md` | New | Report or test evidence | documentation commit (see Git evidence) |
| `reports/phase-7-test-output.txt` | New | Report or test evidence | documentation commit (see Git evidence) |
| `scripts/build.js` | Modified | Include filter module | 1e968c9 |
| `test-support/dom.js` | Modified | Fake DOM filter elements | 1e968c9 |
| `tests/app.test.js` | Modified | Filter interaction tests | 1e968c9 |
| `tests/build.test.js` | Modified | Offline filter regression | 1e968c9 |
| `tests/filters.test.js` | New | Pure filter tests | 1e968c9 |
| `tests/ui.test.js` | Modified | Version assertion | 1e968c9 |
| `tests/version.test.js` | Modified | Version assertion | 1e968c9 |

Code/test diff before report commit:
```text
CHANGELOG.md          |  9 ++++++
 README.md             |  3 +-
 css/style.css         | 18 +++++++++++
 dist/app.bundle.js    | 82 ++++++++++++++++++++++++++++++++++++++++++++-------
 index.html            | 11 +++++++
 js/app.js             | 16 +++++++---
 js/filters.js         | 27 +++++++++++++++++
 js/ui.js              | 37 +++++++++++++++++++----
 js/version.js         |  2 +-
 package.json          |  2 +-
 scripts/build.js      |  2 +-
 test-support/dom.js   |  2 +-
 tests/app.test.js     | 35 ++++++++++++++++++++++
 tests/build.test.js   |  8 ++++-
 tests/filters.test.js | 38 ++++++++++++++++++++++++
 tests/ui.test.js      |  2 +-
 tests/version.test.js |  2 +-
 17 files changed, 268 insertions(+), 28 deletions(-)
```

## 8. Files
Final tracked paths (* changed/new):
```text
.gitignore
CHANGELOG.md *
README.md *
css/style.css *
data/visits.json
dist/app.bundle.js *
index.html *
js/app.js *
js/filters.js *
js/loader.js
js/overlap.js
js/scheduler.js
js/statusStore.js
js/summary.js
js/travelGap.js
js/ui.js *
js/validator.js
js/version.js *
package.json *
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
reports/phase-7-report.md *
reports/phase-7-test-output.txt *
scripts/build.js *
test-support/dom.js *
tests/app.test.js *
tests/build.test.js *
tests/filters.test.js *
tests/loader.test.js
tests/overlap.test.js
tests/scheduler.test.js
tests/smoke.test.js
tests/statusStore.test.js
tests/summary.test.js
tests/travelGap.test.js
tests/ui.test.js *
tests/validator.test.js
tests/version.test.js *
```
19 changed/new files; 44 total expected files. No deletions. Prior reports preserved.

## 9. Manual verification
All actual browser checks NOT VERIFIED. Double-click index.html (file:///), expect version 0.7.0, 8 visits, 7 valid, 1 invalid; Ali 1–3, Mei Ling 4–6, Ravi 8 plus invalid 7. Verify overlap 1/2, travel 2/3, daily rows Dec 8: 6/0/0/3 and Dec 9: 2/0/0/1. Select Ali (3), Mei Ling (3), Ravi (2); flagged only all (4: 1,2,3,7), Ravi flagged (1), Mei Ling flagged (0, readable no-match message). Mark ID 2 Done, filter away and back, check Done persists and global daily total unchanged; switch Late, check count updates. Reset filters restores 8 without resetting status. Upload JSON with missing staff, duplicate IDs, HTML-like names, empty array and malformed JSON; verify unassigned option, literal text, filter/status reset and disabled controls on error/empty. Test mobile width 375px, keyboard Tab/focus, and no console errors.

### Windows publishing commands
```powershell
Set-Location "C:\Users\ytche\AndroidStudioProjects\Jeto-Solvex-Assesment"
git rev-parse --show-toplevel
git status
git branch --show-current
git fetch origin
git checkout phase-6-status-summary
git pull --ff-only origin phase-6-status-summary
git rev-parse HEAD
Get-Content package.json
```
Expected clean working tree, Phase 6 branch, commit `8392279a0565b99e875a25da79ab68cb5ff2ea5e`, version 0.6.0. Stop if a command fails or the baseline differs.

```powershell
git checkout -b phase-7-integration-ui
git branch --show-current
$zip = Join-Path $HOME "Downloads\phase-7-changed-files.zip"
Expand-Archive -LiteralPath $zip -DestinationPath (Get-Location).Path -Force
Get-Content package.json
Test-Path .\js\filters.js
Test-Path .\reports\phase-7-report.md
Test-Path .\phase-7-changed-files
npm run build
node --test
git hash-object --no-filters dist/app.bundle.js
(Get-Item .\dist\app.bundle.js).Length
```
Expected branch `phase-7-integration-ui`, version 0.7.0, path checks True, True, False, 167 passing tests, 0 failures/skips, bundle 21294 bytes and hash `5a8950257cdd9fbc54576b7693ac2c3ff62b5762`. Stop if tests fail or hash differs.

```powershell
git status
npm run build
git add CHANGELOG.md README.md css/style.css dist/app.bundle.js index.html js/app.js js/filters.js js/ui.js js/version.js package.json scripts/build.js test-support/dom.js tests/app.test.js tests/build.test.js tests/filters.test.js tests/ui.test.js tests/version.test.js
git diff --cached --stat
git commit -m "Add staff and flagged-only filters with regression tests"
npm run build
git add reports/phase-7-report.md reports/phase-7-test-output.txt
git commit -m "Document Phase 7 and preserve full test output"
git status
git show HEAD:package.json
git ls-tree --name-only HEAD reports/
git tag -a v0.7.0 -m "Phase 7 integration and UI 0.7.0"
git cat-file -t v0.7.0
git rev-parse HEAD
git rev-parse "v0.7.0^{}"
git push -u origin phase-7-integration-ui
git push origin v0.7.0
git ls-remote --heads --tags origin
git show v0.7.0:package.json
git hash-object --no-filters dist/app.bundle.js
git diff --stat v0.6.0 HEAD
```
Expected two commits, clean tree, annotated tag type `tag`, identical HEAD and peeled tag commit, new remote branch and tag, version 0.7.0 and matching bundle hash. Do not merge main. Remote publication not verified until commands are performed and checked.

## 10. Assumptions and deviations
Filters are optional UI enhancements, not a mandatory assessment requirement. Flagged includes invalid records plus overlaps/travel gaps. Staff selection uses trimmed case-sensitive names from existing schedule groups; unassigned has a distinct selector. Filters intersect, do not recompute conflict detection, and retain chronological order. Summary and global counts are dataset-wide; a separate visible count clarifies filtering. Status persists across filter changes but resets on upload/reload as in Phase 6. Filters reset on successful or unsuccessful upload. No later-phase changes.

## 11. Known limitations
Browser file navigation blocked by administrator policy. Actual Windows working tree, browser rendering, responsiveness and file-picker interaction remain unverified. Status is in memory only. Final README assessment-specific timing, prompts and AI-use evidence still require Phase 8 and user confirmation.

## 12. Next step — Phase 8 final review (1.0.0)
Base branch phase-7-integration-ui; planned branch phase-8-final-review. Verify publication, baseline tests, all five mandatory requirements, manual browser flow, responsive layout and submission README. Include actual estimated/elapsed time supplied by user, AI tools and three actual prompts, genuine error and fix, testing and improvements. Preserve full chat history and avoid invented timing. Rebuild and rerun all tests; inspect version, bundle, documentation and clean Git state. Risks: unverified browser behavior, inaccurate personal timing, wrong branch/tag, stale bundle. Do not merge or publish without agreed workflow.

## 13. Checklist
- [x] Baseline hashes 42/42; 153/153 tests; unchanged bundle.
- [x] Staff and flagged-only filters, intersection, reset, counts, status retention, safe text rendering.
- [x] 167/167 automated tests and version consistency; generated bundle included.
- [x] Changed files listed; source and raw TAP provided; manual checks described.
- [ ] Actual browser and Windows checks (NOT VERIFIED).
- [ ] Phase 7 branch and tag pushed and verified on origin (NOT PUSHED).
- [ ] Final assessment documentation and Phase 8 (NOT STARTED).

STOP — await continue.
