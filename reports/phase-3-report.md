# Phase 3 Report — Field Visit Planner

## 1. Summary
Phase 3 implements R1 staff schedules with trimmed case-sensitive names, deterministic chronological sorting, and UTC date headings. Invalid visits remain visible under their staff or in a final unassigned section. The application retains its classic offline bundle, JSON uploads and validation counts. The verified Phase 2 baseline passed all 80 tests, and the final Phase 3 build passed all 94 tests. Version 0.3.0 is prepared locally; publication and real-browser testing are not verified.

## 2. Repository details
- Repository: shingjiexun/Jeto-Solvex-Assesment.
- Base: latest phase-2-validation, two commits ahead of remote v0.2.0; only net change is .gitignore.
- Remote Phase 2 release commit: ea27d0b36c65cc615b34a16ec40e5e6c8ed1c6d3.
- Work: /mnt/data/phase3-work, branch phase-3-schedule, isolated copy authorized by user.
- Phase 3 tag/push: NOT PUSHED / NOT VERIFIED ON ORIGIN. No remote writes attempted. Local tag is created after report commit; exact final commit hash cannot be embedded in its own contents without changing that hash. See final Git evidence supplied separately in chat.
- Direct git ls-remote --heads --tags origin failed: Could not resolve host: github.com. GitHub connector comparison confirmed Phase 2 branch is ahead by 2, behind by 0. No actual remote refs were fetched through git.
- Source ZIP comparison: 29 of 30 files matched the latest branch by blob hash. .gitignore had a final newline in ZIP (76b4ec88c88a560f3b117b3c78d25cfd28b3c91d), absent on origin (0298680844cea87be54d13ea9598acc6e6ad7916). Synchronized exactly before baseline. All expected files then matched. No old report edited.
- Before: git rev-parse --show-toplevel = /mnt/data/phase3-work; git status = On branch phase-2-validation, nothing to commit, working tree clean; git branch --show-current = phase-2-validation.
- Local commits only (not in user's repo):

```text
d73c721 Test deterministic schedules and offline rendering
6aa1917 Implement staff schedules and UTC date grouping
69c3f53 Snapshot verified Phase 2 branch
```

## 3. What was done
1. Verified all baseline files against GitHub and synchronized .gitignore.
2. Built and tested the original Phase 2 baseline before application edits.
3. Added pure compareVisits, sortByStart, groupByStaff, buildSchedules and UTC formatting helpers.
4. Grouped valid visits into staff/date timelines and kept invalid records in original order, including unassigned records.
5. Replaced the flat table with staff sections, date headings and readable invalid-record lists; retained counts, source, upload and version.
6. Updated README, CHANGELOG, version files and classic bundle.
7. Replaced scheduler stub and updated app, UI, build and version tests.
8. Recorded full TAP and prepared root-relative changed-file ZIP.

## 4. What was tested
| Test file | Test name | Purpose |
|---|---|---|
| tests/app.test.js | initialization and upload share parsing, validation and schedule rebuilding | Startup/upload regression and schedule rebuilding |
| tests/build.test.js | deterministic bundle matches fresh build | Offline bundle integrity, syntax, startup and collisions |
| tests/build.test.js | classic script has no module statements and parses | Offline bundle integrity, syntax, startup and collisions |
| tests/build.test.js | bundle starts with no fetch and validates embedded sample | Offline bundle integrity, syntax, startup and collisions |
| tests/build.test.js | HTML uses local classic bundle | Offline bundle integrity, syntax, startup and collisions |
| tests/build.test.js | duplicate top-level declarations fail build | Offline bundle integrity, syntax, startup and collisions |
| tests/loader.test.js | valid date and leap day | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-02-29 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "1900-02-29 00:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026/12/08 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-08T09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-08" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-08 09:00:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-13-08 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-00-08 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-00 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-32 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-02-30 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-04-31 09:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-08 24:00" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-08 09:60" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "" | Existing parsing and loading regression |
| tests/loader.test.js | reject date "   " | Existing parsing and loading regression |
| tests/loader.test.js | reject date null | Existing parsing and loading regression |
| tests/loader.test.js | reject date undefined | Existing parsing and loading regression |
| tests/loader.test.js | reject date 123 | Existing parsing and loading regression |
| tests/loader.test.js | reject date "2026-12-08 09:00\\n" | Existing parsing and loading regression |
| tests/loader.test.js | deterministic and increasing timestamps | Existing parsing and loading regression |
| tests/loader.test.js | sample has eight visits; record 7 has no parse issues | Existing parsing and loading regression |
| tests/loader.test.js | reject JSON "" | Existing parsing and loading regression |
| tests/loader.test.js | reject JSON "  " | Existing parsing and loading regression |
| tests/loader.test.js | reject JSON "{" | Existing parsing and loading regression |
| tests/loader.test.js | reject JSON "{}" | Existing parsing and loading regression |
| tests/loader.test.js | reject JSON "\\"hello\\"" | Existing parsing and loading regression |
| tests/loader.test.js | reject JSON null | Existing parsing and loading regression |
| tests/loader.test.js | empty array is valid | Existing parsing and loading regression |
| tests/loader.test.js | raw unchanged and bad date recorded | Existing parsing and loading regression |
| tests/loader.test.js | fetch success | Existing parsing and loading regression |
| tests/loader.test.js | network and HTTP failure use matching embedded sample | Existing parsing and loading regression |
| tests/loader.test.js | malformed fetched data reports error instead of masking it | Existing parsing and loading regression |
| tests/scheduler.test.js | sample schedules and invalid record 7 | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | unsorted input sorts and sorted input remains ordered | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | start ties use end then id for all six permutations | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | dates group and sort across days | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | midnight crossing uses start date and displays end date | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | staff groups trim names, preserve case, and separate identical times | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | staff order compares Unicode code points, not locale or UTF-16 units | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | invalid staff records retain original order and errors | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | missing blank non-string staff and non-object records are unassigned | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | duplicate IDs remain invalid in their staff sections | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | all invalid records have no timeline | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | single visit and empty input | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | scheduler does not mutate input or visit objects | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/scheduler.test.js | formatting uses fixed UTC timestamps independent of timezone | Pure R1 scheduling, ordering, grouping and UTC formatting |
| tests/smoke.test.js | Node test runner executes ES modules | Test runner |
| tests/statusStore.test.js | statusStore remains a stub | Later phase remains stub |
| tests/summary.test.js | summary remains a stub | Later phase remains stub |
| tests/ui.test.js | renders sample staff schedules, dates, IDs and invalid error | Staff presentation, safe text, counts and errors |
| tests/ui.test.js | renders literal HTML-like staff and client text, count grammar, empty and errors | Staff presentation, safe text, counts and errors |
| tests/validator.test.js | valid record passes; unknown field ignored | Existing R4 validation regression |
| tests/validator.test.js | missing id | Existing R4 validation regression |
| tests/validator.test.js | missing staff | Existing R4 validation regression |
| tests/validator.test.js | missing client | Existing R4 validation regression |
| tests/validator.test.js | missing city | Existing R4 validation regression |
| tests/validator.test.js | missing start | Existing R4 validation regression |
| tests/validator.test.js | missing end | Existing R4 validation regression |
| tests/validator.test.js | staff null: MISSING_FIELD | Existing R4 validation regression |
| tests/validator.test.js | staff undefined: MISSING_FIELD | Existing R4 validation regression |
| tests/validator.test.js | client : EMPTY_FIELD | Existing R4 validation regression |
| tests/validator.test.js | city   : EMPTY_FIELD | Existing R4 validation regression |
| tests/validator.test.js | id 1: WRONG_TYPE | Existing R4 validation regression |
| tests/validator.test.js | id 1.5: WRONG_TYPE | Existing R4 validation regression |
| tests/validator.test.js | id 0: WRONG_TYPE | Existing R4 validation regression |
| tests/validator.test.js | id -1: WRONG_TYPE | Existing R4 validation regression |
| tests/validator.test.js | staff 1: WRONG_TYPE | Existing R4 validation regression |
| tests/validator.test.js | start bad: INVALID_DATE | Existing R4 validation regression |
| tests/validator.test.js | end bad: INVALID_DATE | Existing R4 validation regression |
| tests/validator.test.js | start 2026-02-30 09:00: INVALID_DATE | Existing R4 validation regression |
| tests/validator.test.js | end 2026-12-08 24:00: INVALID_DATE | Existing R4 validation regression |
| tests/validator.test.js | end 2026-12-08 08:59: END_NOT_AFTER_START | Existing R4 validation regression |
| tests/validator.test.js | end 2026-12-08 09:00: END_NOT_AFTER_START | Existing R4 validation regression |
| tests/validator.test.js | one minute duration valid | Existing R4 validation regression |
| tests/validator.test.js | both dates bad, no chronology error | Existing R4 validation regression |
| tests/validator.test.js | multiple errors reported | Existing R4 validation regression |
| tests/validator.test.js | invalid record null | Existing R4 validation regression |
| tests/validator.test.js | invalid record [] | Existing R4 validation regression |
| tests/validator.test.js | invalid record "text" | Existing R4 validation regression |
| tests/validator.test.js | invalid record 12 | Existing R4 validation regression |
| tests/validator.test.js | input not mutated | Existing R4 validation regression |
| tests/validator.test.js | sample only id 7 invalid | Existing R4 validation regression |
| tests/validator.test.js | 2 duplicate ids all flagged | Existing R4 validation regression |
| tests/validator.test.js | 3 duplicate ids all flagged | Existing R4 validation regression |
| tests/validator.test.js | order preserved, mixed counts, empty list | Existing R4 validation regression |
| tests/version.test.js | package and application versions match SemVer | Version consistency |

## 5. Test results
Node v22.16.0; npm 10.9.2; Git 2.47.3. Commands: `npm run build` then `node --test`.
Baseline: 80 passed, 0 failed, 0 skipped; bundle 8020 bytes; hash a03998e71298e24ea06a88ebc03d20d5fae85801 unchanged. Final: 94 passed, 0 failed, 0 skipped; bundle 11465 bytes; Git blob SHA-1 0ee19dcb05ad955bc660fe172069301e9645ad42.

| Test | PASS/FAIL | Notes |
|---|---|---|
| app.test.js | PASS | 1/1 |
| build.test.js | PASS | 5/5 |
| loader.test.js | PASS | 34/34 |
| scheduler.test.js | PASS | 14/14 |
| smoke.test.js | PASS | 1/1 |
| statusStore.test.js | PASS | 1/1 |
| summary.test.js | PASS | 1/1 |
| ui.test.js | PASS | 2/2 |
| validator.test.js | PASS | 34/34 |
| version.test.js | PASS | 1/1 |

Build output:
```text

> field-visit-planner@0.3.0 build
> node scripts/build.js

Built dist/app.bundle.js (11465 bytes)
```

Full baseline TAP:
```text
TAP version 13
# Subtest: initialization and upload share the parsing and validation path
ok 1 - initialization and upload share the parsing and validation path
  ---
  duration_ms: 3.40398
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 2 - deterministic bundle matches fresh build
  ---
  duration_ms: 2.464328
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 3 - classic script has no module statements and parses
  ---
  duration_ms: 0.232605
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 4 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 7.316123
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 5 - HTML uses local classic bundle
  ---
  duration_ms: 0.312203
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 6 - duplicate top-level declarations fail build
  ---
  duration_ms: 0.812903
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 7 - valid date and leap day
  ---
  duration_ms: 2.112377
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 8 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.249739
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 9 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.131094
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 10 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.119677
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 11 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.207877
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 12 - reject date "2026-12-08"
  ---
  duration_ms: 0.117955
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 13 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.181859
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 14 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.118796
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 15 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.4055
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 16 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.42507
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 17 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.260676
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 18 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 1.38412
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 19 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.101601
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 20 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.076383
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 21 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.076813
  type: 'test'
  ...
# Subtest: reject date ""
ok 22 - reject date ""
  ---
  duration_ms: 0.070414
  type: 'test'
  ...
# Subtest: reject date "   "
ok 23 - reject date "   "
  ---
  duration_ms: 0.076584
  type: 'test'
  ...
# Subtest: reject date null
ok 24 - reject date null
  ---
  duration_ms: 0.06769
  type: 'test'
  ...
# Subtest: reject date undefined
ok 25 - reject date undefined
  ---
  duration_ms: 0.068071
  type: 'test'
  ...
# Subtest: reject date 123
ok 26 - reject date 123
  ---
  duration_ms: 0.069643
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 27 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.072377
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 28 - deterministic and increasing timestamps
  ---
  duration_ms: 0.229039
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 29 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.431889
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 30 - reject JSON ""
  ---
  duration_ms: 0.097745
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 31 - reject JSON "  "
  ---
  duration_ms: 0.073308
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 32 - reject JSON "{"
  ---
  duration_ms: 0.120999
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 33 - reject JSON "{}"
  ---
  duration_ms: 0.078456
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 34 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.075672
  type: 'test'
  ...
# Subtest: reject JSON null
ok 35 - reject JSON null
  ---
  duration_ms: 0.06712
  type: 'test'
  ...
# Subtest: empty array is valid
ok 36 - empty array is valid
  ---
  duration_ms: 0.157664
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 37 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.362848
  type: 'test'
  ...
# Subtest: fetch success
ok 38 - fetch success
  ---
  duration_ms: 0.288858
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 39 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.820104
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 40 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.205864
  type: 'test'
  ...
# Subtest: scheduler remains a stub
ok 41 - scheduler remains a stub
  ---
  duration_ms: 1.474062
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 42 - Node test runner executes ES modules
  ---
  duration_ms: 0.710843
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 43 - statusStore remains a stub
  ---
  duration_ms: 1.194649
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 44 - summary remains a stub
  ---
  duration_ms: 1.82319
  type: 'test'
  ...
# Subtest: renders source, counts, version, invalid labels and errors as text
ok 45 - renders source, counts, version, invalid labels and errors as text
  ---
  duration_ms: 3.036997
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 46 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.312143
  type: 'test'
  ...
# Subtest: missing id
ok 47 - missing id
  ---
  duration_ms: 0.281987
  type: 'test'
  ...
# Subtest: missing staff
ok 48 - missing staff
  ---
  duration_ms: 0.137504
  type: 'test'
  ...
# Subtest: missing client
ok 49 - missing client
  ---
  duration_ms: 0.090544
  type: 'test'
  ...
# Subtest: missing city
ok 50 - missing city
  ---
  duration_ms: 0.174328
  type: 'test'
  ...
# Subtest: missing start
ok 51 - missing start
  ---
  duration_ms: 0.130994
  type: 'test'
  ...
# Subtest: missing end
ok 52 - missing end
  ---
  duration_ms: 0.131695
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 53 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.751923
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 54 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.307906
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 55 - client : EMPTY_FIELD
  ---
  duration_ms: 0.300925
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 56 - city   : EMPTY_FIELD
  ---
  duration_ms: 0.884821
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 57 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.078065
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 58 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.049994
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 59 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.044345
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 60 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.045507
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 61 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.119006
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 62 - start bad: INVALID_DATE
  ---
  duration_ms: 0.064335
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 63 - end bad: INVALID_DATE
  ---
  duration_ms: 0.04745
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 64 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.041321
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 65 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.097875
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 66 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.046509
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 67 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.038337
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 68 - one minute duration valid
  ---
  duration_ms: 0.067881
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 69 - both dates bad, no chronology error
  ---
  duration_ms: 0.096683
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 70 - multiple errors reported
  ---
  duration_ms: 0.081241
  type: 'test'
  ...
# Subtest: invalid record null
ok 71 - invalid record null
  ---
  duration_ms: 0.068111
  type: 'test'
  ...
# Subtest: invalid record []
ok 72 - invalid record []
  ---
  duration_ms: 0.038006
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 73 - invalid record "text"
  ---
  duration_ms: 0.030795
  type: 'test'
  ...
# Subtest: invalid record 12
ok 74 - invalid record 12
  ---
  duration_ms: 0.031928
  type: 'test'
  ...
# Subtest: input not mutated
ok 75 - input not mutated
  ---
  duration_ms: 0.292213
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 76 - sample only id 7 invalid
  ---
  duration_ms: 0.420923
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 77 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.195219
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 78 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.083674
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 79 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.129241
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 80 - package and application versions match SemVer
  ---
  duration_ms: 1.156813
  type: 'test'
  ...
1..80
# tests 80
# suites 0
# pass 80
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 282.143032
```

Full final TAP (also reports/phase-3-test-output.txt):
```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 4.387347
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 2 - deterministic bundle matches fresh build
  ---
  duration_ms: 2.922027
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 3 - classic script has no module statements and parses
  ---
  duration_ms: 0.260956
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 4 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 5.57911
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 5 - HTML uses local classic bundle
  ---
  duration_ms: 0.254947
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 6 - duplicate top-level declarations fail build
  ---
  duration_ms: 0.693117
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 7 - valid date and leap day
  ---
  duration_ms: 1.893514
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 8 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.172866
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 9 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.075382
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 10 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.065477
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 11 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.138575
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 12 - reject date "2026-12-08"
  ---
  duration_ms: 0.065067
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 13 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.153648
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 14 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.065978
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 15 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.281186
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 16 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.274727
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 17 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.199385
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 18 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 0.070464
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 19 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.074821
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 20 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.039128
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 21 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.032719
  type: 'test'
  ...
# Subtest: reject date ""
ok 22 - reject date ""
  ---
  duration_ms: 0.029544
  type: 'test'
  ...
# Subtest: reject date "   "
ok 23 - reject date "   "
  ---
  duration_ms: 0.028593
  type: 'test'
  ...
# Subtest: reject date null
ok 24 - reject date null
  ---
  duration_ms: 0.02685
  type: 'test'
  ...
# Subtest: reject date undefined
ok 25 - reject date undefined
  ---
  duration_ms: 0.026249
  type: 'test'
  ...
# Subtest: reject date 123
ok 26 - reject date 123
  ---
  duration_ms: 0.025909
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 27 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.027681
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 28 - deterministic and increasing timestamps
  ---
  duration_ms: 0.138284
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 29 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.234296
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 30 - reject JSON ""
  ---
  duration_ms: 0.055773
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 31 - reject JSON "  "
  ---
  duration_ms: 0.073649
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 32 - reject JSON "{"
  ---
  duration_ms: 0.065717
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 33 - reject JSON "{}"
  ---
  duration_ms: 0.030796
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 34 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.030375
  type: 'test'
  ...
# Subtest: reject JSON null
ok 35 - reject JSON null
  ---
  duration_ms: 0.02696
  type: 'test'
  ...
# Subtest: empty array is valid
ok 36 - empty array is valid
  ---
  duration_ms: 0.074891
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 37 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.248538
  type: 'test'
  ...
# Subtest: fetch success
ok 38 - fetch success
  ---
  duration_ms: 0.191644
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 39 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.581121
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 40 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.139837
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 41 - sample schedules and invalid record 7
  ---
  duration_ms: 3.448847
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 42 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.291181
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 43 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.323098
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 44 - dates group and sort across days
  ---
  duration_ms: 0.286935
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 45 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.21666
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 46 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 2.253006
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 47 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.300836
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 48 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.198334
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 49 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.524837
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 50 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.652836
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 51 - all invalid records have no timeline
  ---
  duration_ms: 0.192826
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 52 - single visit and empty input
  ---
  duration_ms: 0.20253
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 53 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.314175
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 54 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.135441
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 55 - Node test runner executes ES modules
  ---
  duration_ms: 0.592918
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 56 - statusStore remains a stub
  ---
  duration_ms: 0.928765
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 57 - summary remains a stub
  ---
  duration_ms: 1.169192
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 58 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 4.491572
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 59 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 0.834305
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 60 - valid record passes; unknown field ignored
  ---
  duration_ms: 2.015034
  type: 'test'
  ...
# Subtest: missing id
ok 61 - missing id
  ---
  duration_ms: 0.291612
  type: 'test'
  ...
# Subtest: missing staff
ok 62 - missing staff
  ---
  duration_ms: 0.116412
  type: 'test'
  ...
# Subtest: missing client
ok 63 - missing client
  ---
  duration_ms: 0.089333
  type: 'test'
  ...
# Subtest: missing city
ok 64 - missing city
  ---
  duration_ms: 0.169101
  type: 'test'
  ...
# Subtest: missing start
ok 65 - missing start
  ---
  duration_ms: 0.176962
  type: 'test'
  ...
# Subtest: missing end
ok 66 - missing end
  ---
  duration_ms: 0.168058
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 67 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.843218
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 68 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.263951
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 69 - client : EMPTY_FIELD
  ---
  duration_ms: 0.388045
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 70 - city   : EMPTY_FIELD
  ---
  duration_ms: 1.00585
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 71 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.136432
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 72 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.054091
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 73 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.044866
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 74 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.044626
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 75 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.131805
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 76 - start bad: INVALID_DATE
  ---
  duration_ms: 0.102021
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 77 - end bad: INVALID_DATE
  ---
  duration_ms: 0.071576
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 78 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.047661
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 79 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.044136
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 80 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.038877
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 81 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.036885
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 82 - one minute duration valid
  ---
  duration_ms: 0.069103
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 83 - both dates bad, no chronology error
  ---
  duration_ms: 0.132356
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 84 - multiple errors reported
  ---
  duration_ms: 0.087279
  type: 'test'
  ...
# Subtest: invalid record null
ok 85 - invalid record null
  ---
  duration_ms: 0.067059
  type: 'test'
  ...
# Subtest: invalid record []
ok 86 - invalid record []
  ---
  duration_ms: 0.038417
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 87 - invalid record "text"
  ---
  duration_ms: 0.031267
  type: 'test'
  ...
# Subtest: invalid record 12
ok 88 - invalid record 12
  ---
  duration_ms: 0.032538
  type: 'test'
  ...
# Subtest: input not mutated
ok 89 - input not mutated
  ---
  duration_ms: 0.342487
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 90 - sample only id 7 invalid
  ---
  duration_ms: 0.454332
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 91 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.173738
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 92 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.083053
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 93 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.131785
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 94 - package and application versions match SemVer
  ---
  duration_ms: 1.216311
  type: 'test'
  ...
1..94
# tests 94
# suites 0
# pass 94
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 240.758337
```

## 6. Failures and fixes
No automated test failures. Direct Git network access failed due to DNS; used user-authorized ZIP plus connector hash comparison. The baseline ignore-file newline differed and was synchronized before application edits. Real browser checks were not attempted in this phase, per user instructions. No patch bump because no failed application test required a fix.

## 7. Changes by file
| File | Created/Modified | What and why | Commit hash (isolated copy only) |
|---|---|---|---|
| CHANGELOG.md | Modified | 0.3.0 release entry | 6aa1917 |
| README.md | Modified | Describe schedule and offline usage | 6aa1917 |
| css/style.css | Modified | Replace table styles with staff-section styles | 6aa1917 |
| dist/app.bundle.js | Modified | Rebuild offline bundle | 6aa1917 |
| index.html | Modified | Replace table with schedule container | 6aa1917 |
| js/app.js | Modified | Validate, build schedules, render | 6aa1917 |
| js/scheduler.js | Modified | Pure grouping, sorting and UTC formatting | 6aa1917 |
| js/ui.js | Modified | Staff/day/invalid rendering and counts | 6aa1917 |
| js/version.js | Modified | Set 0.3.0 | 6aa1917 |
| package.json | Modified | Set version 0.3.0 | 6aa1917 |
| reports/phase-3-report.md | Created | Record evidence | Report commit (see final Git evidence) |
| reports/phase-3-test-output.txt | Created | Complete raw TAP | Report commit (see final Git evidence) |
| tests/app.test.js | Modified | Upload rebuild and regression assertions | d73c721 |
| tests/build.test.js | Modified | Verify offline staff sections and new version | d73c721 |
| tests/scheduler.test.js | Modified | Replace stub with schedule tests | d73c721 |
| tests/ui.test.js | Modified | Replace table assertions with schedule tests | d73c721 |
| tests/version.test.js | Modified | Assert 0.3.0 and retain consistency checks | d73c721 |

Actual `git diff --stat v0.2.0 HEAD` before report commit (local v0.2.0 is the latest Phase 2 snapshot, not remote tag):
```text
CHANGELOG.md            |  10 ++++
 README.md               |   5 +-
 css/style.css           |  14 +++---
 dist/app.bundle.js      | 122 ++++++++++++++++++++++++++++++++++++++++++------
 index.html              |   5 +-
 js/app.js               |   5 +-
 js/scheduler.js         |  60 +++++++++++++++++++++++-
 js/ui.js                |  55 +++++++++++++++++-----
 js/version.js           |   2 +-
 package.json            |   2 +-
 tests/app.test.js       |  57 +++++++++++-----------
 tests/build.test.js     |   3 +-
 tests/scheduler.test.js |  98 +++++++++++++++++++++++++++++++++++++-
 tests/ui.test.js        |  53 ++++++++++++++-------
 tests/version.test.js   |   1 +
 15 files changed, 402 insertions(+), 90 deletions(-)
```

Bundle first ten lines:
```js
// Generated by scripts/build.js; do not edit.
(function () {
"use strict";
// js/version.js
const APP_VERSION = "0.3.0";

// js/loader.js
function parseDateTime(str) {
  const fail = error => ({ ok: false, error });
  if (typeof str !== 'string') return fail('Expected a date string');
```
Bundle last ten lines:
```js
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
Final repo tree (relative paths; * modified, + new):
```text
.gitignore
CHANGELOG.md [*]
README.md [*]
css/style.css [*]
data/visits.json
dist/app.bundle.js [*]
index.html [*]
js/app.js [*]
js/loader.js
js/scheduler.js [*]
js/statusStore.js
js/summary.js
js/ui.js [*]
js/validator.js
js/version.js [*]
package.json [*]
reports/phase-1-report.md
reports/phase-2-report.md
reports/phase-3-report.md [+]
reports/phase-3-test-output.txt [+]
scripts/build.js
test-support/dom.js
tests/app.test.js [*]
tests/build.test.js [*]
tests/loader.test.js
tests/scheduler.test.js [*]
tests/smoke.test.js
tests/statusStore.test.js
tests/summary.test.js
tests/ui.test.js [*]
tests/validator.test.js
tests/version.test.js [*]
```

## 9. Manual verification
All real-browser checks NOT VERIFIED. Double-click index.html (file:///; no server). Expect embedded sample, 8 visits, 7 valid, 1 invalid, Ali IDs 1,2,3; Mei Ling IDs 4,5,6; Ravi ID 8 and invalid ID 7 with end must be strictly after start; footer v0.3.0. Upload the following JSON (outside the repo):
```json
[
 {"id":3,"staff":"Ali","client":"Later","city":"Ipoh","start":"2026-12-08 11:00","end":"2026-12-08 12:00"},
 {"id":1,"staff":"Ali","client":"Earlier","city":"Ipoh","start":"2026-12-08 09:00","end":"2026-12-08 10:00"},
 {"id":2,"staff":"Bob","client":"B","city":"Ipoh","start":"2026-12-08 10:00","end":"2026-12-08 11:00"},
 {"id":4,"staff":"Bob","client":"Duplicate A","city":"Ipoh","start":"2026-12-08 12:00","end":"2026-12-08 13:00"},
 {"id":4,"staff":"Ali","client":"Duplicate B","city":"Ipoh","start":"2026-12-08 13:00","end":"2026-12-08 14:00"},
 {"id":5,"client":"No staff","city":"Ipoh","start":"2026-12-08 14:00","end":"2026-12-08 15:00"}
]
```
Expect 6 visits, 3 valid, 3 invalid; Ali 1 then 3; Bob 2; duplicate 4 in both invalid lists; final unassigned ID 5 with staff required. Phase 2 pending checks: direct-open startup, actual file picker, malformed JSON, empty array (No visits), missing required field, duplicate IDs, literal <b>x</b> text, count grammar and version footer; all NOT VERIFIED in real browser. VM startup passed without fetch; this is not a browser verification.

## 10. Assumptions and deviations
- Staff names trimmed, case-sensitive, Unicode code-point order (not locale or UTF-16 order); validated input assumed. groupByStaff returns Map plus unassigned array; no inputs mutated, outputs retain visit references.
- Sort startTs, endTs, numeric id; native stable sort on copy. Invalid visits excluded from timeline and retained in original input order within their sections. Missing/blank/non-string staff or non-object raw goes to unassigned. UTC date and time formatting uses numeric timestamps. End date shown when different.
- Flat table replaced by lists. Counts remain totals across all records. Invalid records retain all validation messages and raw value for non-object inputs. No visits message only for successful empty dataset, not a parse failure.
- Replaced tests: scheduler remains a stub -> 14 schedule tests; initialization and upload share the parsing and validation path -> schedule rebuilding with existing error/count assertions; renders source, counts, version, invalid labels and errors as text -> two schedule/grammar/safe-text tests. Build startup test updated to check staff names and v0.3.0; version test updated to assert target. Other baseline tests untouched. 80 baseline tests before edits, 94 final tests (not 80 original identical test definitions).
- Local snapshot history is not user's history. Phase 2 report left unchanged as instructed. Release 0.3.0 not published. Report cannot contain its own final commit hash; final evidence in chat. Full source delivered separately, generated bundle excerpt only.

## 11. Known limitations
No overlap, travel-gap, Done/Late, daily summary, staff filter or flagged-only toggle. Offline bundle must be rebuilt after source edits. Embedded sample remains default. Browser rendering, file upload and user's local git status not verified. Direct Git remote network unavailable. No origin publication of Phase 3 attempted. Earlier Phase 2 report still says NOT PUSHED, unchanged by request.

## 12. Next step — Phase 4 (R2 Overlap)
Target 0.4.0; branch phase-4-overlap from published phase-3-schedule. Verify publication and run baseline. Implement pure overlap checks for valid same-staff visits, including nested/non-adjacent intervals; show flags without changing validation status. Planned tests: overlapping pair, touching boundaries, nested visits, different staff, separate dates, invalid exclusion, input immutability, upload/UI and offline regression. Planned files: scheduler.js (or separate overlap module with build order update), app.js, ui.js, tests, version.js, package.json, CHANGELOG.md, bundle and Phase 4 report. Risks: missing nested overlaps, mixing invalid records into flags, treating touching boundaries as overlap, stale bundle. Travel gap and statuses remain out of scope. NOT STARTED.

## 13. Checklist
- [x] Phase 2 baseline 80/80 passed; bundle unchanged.
- [x] Phase 3 94/94 passed; no skipped tests.
- [x] Bundle up to date and version files consistent.
- [x] Files listed and source delivered.
- [x] Full TAP recorded.
- [x] Manual browser check described.
- [x] R1 only; no later-phase logic.
- [ ] Real-browser checks verified.
- [ ] Tag v0.3.0 pushed and verified on origin.
- [ ] Phase 3 pushed to Jeto-Solvex-Assesment.
- [ ] User's git status verified clean.
- [ ] Local final report commit and clean status evidence: see chat after committing this report.

STOP — Awaiting continue before Phase 4.
