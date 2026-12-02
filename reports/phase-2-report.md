# Phase 2 Report — R4 Validation and No-Server Mode

## 1. Summary
Phase 2 implements pure record validation and duplicate ID detection. A classic IIFE bundle loads embedded data without a server, and the UI displays original-order records and validation errors. The baseline 42 tests passed before edits and all 80 Phase 2 tests passed after building. Version 0.2.0 is local only; browser verification and remote publishing remain outstanding.

## 2. Repository details
- Repository: shingjiexun/Jeto-Solvex-Assesment
- Branch: phase-2-validation (isolated local snapshot, not original remote ancestry)
- Phase 1 origin: branch and v0.1.0 reference confirmed through GitHub connector; annotation type not independently verified.
- Version/tag: v0.2.0 (local annotated tag created after report commit).
- Push: NOT PUSHED. Direct Git access fails: Could not resolve host: github.com. No connector publication attempted; annotated tag support unavailable. No merge.
- Commits before report:

```text
6504907 Cover validation, offline startup and bundle integrity
5d7feba Implement R4 validation and offline classic bundle
03aff78 Import Phase 1 source snapshot
```

## 3. What was done
1. Ran 42 baseline tests before changes.
2. Added R4 validation with structured errors and duplicate checks; preserved raw input and order.
3. Hardened normalization for non-plain objects; retained explicit fetcher API for regression tests.
4. Added embedded startup and shared upload validation.
5. Added original-order table, counts, labels and singular wording.
6. Added deterministic restricted IIFE build and committed bundle; updated README, changelog and version.
7. Added validation, UI, app and build tests.

## 4. What was tested
| Test file | Test name/group | Purpose |
|---|---|---|
| loader.test.js | 34 original tests | Date parsing, normalization, JSON and explicit fetch regression |
| validator.test.js | 34 validation tests | Required fields, types, dates, chronology, nonobjects, duplicates, immutability, order, sample |
| app.test.js | initialization and upload | Embedded startup, missing fields, duplicate upload, malformed/empty JSON |
| ui.test.js | counts, version, labels and text | Safe text, singular/plural, errors |
| build.test.js | 5 build tests | Determinism, classic syntax, no-fetch VM, HTML, collisions |
| version.test.js | version consistency | package, module and bundle |
| scheduler/statusStore/summary/smoke.test.js | 4 existing tests | Stubs and runner |

## 5. Test results
Commands: `npm run build` then `node --test`. Baseline: 42 passed, 0 failed/skipped. Final: 80 passed, 0 failed/skipped.

| Test | PASS/FAIL | Notes |
|---|---|---|
| Loader | PASS | 34 |
| Validator | PASS | 34 |
| Build | PASS | 5 |
| App, UI, version | PASS | 3 |
| Stubs and smoke | PASS | 4 |

Build output:
```text

> field-visit-planner@0.2.0 build
> node scripts/build.js

Built dist/app.bundle.js (8020 bytes)

```
Baseline full TAP:
```text
TAP version 13
# Subtest: initialization and upload share the parsing path
ok 1 - initialization and upload share the parsing path
  ---
  duration_ms: 1.375983
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 2 - valid date and leap day
  ---
  duration_ms: 2.862783
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 3 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.386176
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 4 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.270494
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 5 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.209343
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 6 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.326588
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 7 - reject date "2026-12-08"
  ---
  duration_ms: 0.171195
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 8 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.259657
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 9 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.178526
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 10 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.598934
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 11 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.710881
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 12 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.376141
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 13 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 0.231366
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 14 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.112568
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 15 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.08046
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 16 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.075202
  type: 'test'
  ...
# Subtest: reject date ""
ok 17 - reject date ""
  ---
  duration_ms: 0.076595
  type: 'test'
  ...
# Subtest: reject date "   "
ok 18 - reject date "   "
  ---
  duration_ms: 0.074542
  type: 'test'
  ...
# Subtest: reject date null
ok 19 - reject date null
  ---
  duration_ms: 0.105277
  type: 'test'
  ...
# Subtest: reject date undefined
ok 20 - reject date undefined
  ---
  duration_ms: 0.062413
  type: 'test'
  ...
# Subtest: reject date 123
ok 21 - reject date 123
  ---
  duration_ms: 0.066609
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 22 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.07358
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 23 - deterministic and increasing timestamps
  ---
  duration_ms: 0.208461
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 24 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.476231
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 25 - reject JSON ""
  ---
  duration_ms: 0.16062
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 26 - reject JSON "  "
  ---
  duration_ms: 0.070376
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 27 - reject JSON "{"
  ---
  duration_ms: 0.115673
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 28 - reject JSON "{}"
  ---
  duration_ms: 0.073349
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 29 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.077125
  type: 'test'
  ...
# Subtest: reject JSON null
ok 30 - reject JSON null
  ---
  duration_ms: 0.0734
  type: 'test'
  ...
# Subtest: empty array is valid
ok 31 - empty array is valid
  ---
  duration_ms: 0.161221
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 32 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.40182
  type: 'test'
  ...
# Subtest: fetch success
ok 33 - fetch success
  ---
  duration_ms: 0.342771
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 34 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.948957
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 35 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.324945
  type: 'test'
  ...
# Subtest: scheduler remains a stub
ok 36 - scheduler remains a stub
  ---
  duration_ms: 2.03674
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 37 - Node test runner executes ES modules
  ---
  duration_ms: 0.602029
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 38 - statusStore remains a stub
  ---
  duration_ms: 1.147192
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 39 - summary remains a stub
  ---
  duration_ms: 1.398267
  type: 'test'
  ...
# Subtest: renders source, count, version and errors as text
ok 40 - renders source, count, version and errors as text
  ---
  duration_ms: 0.879983
  type: 'test'
  ...
# Subtest: validator remains a stub
ok 41 - validator remains a stub
  ---
  duration_ms: 1.249856
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 42 - package and application versions match SemVer
  ---
  duration_ms: 0.869198
  type: 'test'
  ...
1..42
# tests 42
# suites 0
# pass 42
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 251.186622

```
Final full TAP:
```text
TAP version 13
# Subtest: initialization and upload share the parsing and validation path
ok 1 - initialization and upload share the parsing and validation path
  ---
  duration_ms: 3.56129
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 2 - deterministic bundle matches fresh build
  ---
  duration_ms: 3.575922
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 3 - classic script has no module statements and parses
  ---
  duration_ms: 0.524613
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 4 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 7.963677
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 5 - HTML uses local classic bundle
  ---
  duration_ms: 0.396523
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 6 - duplicate top-level declarations fail build
  ---
  duration_ms: 0.829439
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 7 - valid date and leap day
  ---
  duration_ms: 1.820029
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 8 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.351044
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 9 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.103765
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 10 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.070806
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 11 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.130535
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 12 - reject date "2026-12-08"
  ---
  duration_ms: 0.064015
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 13 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.102793
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 14 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.062574
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 15 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.641909
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 16 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.281341
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 17 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 1.321774
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 18 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 0.075893
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 19 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.043575
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 20 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.115333
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 21 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.043044
  type: 'test'
  ...
# Subtest: reject date ""
ok 22 - reject date ""
  ---
  duration_ms: 0.034802
  type: 'test'
  ...
# Subtest: reject date "   "
ok 23 - reject date "   "
  ---
  duration_ms: 0.034912
  type: 'test'
  ...
# Subtest: reject date null
ok 24 - reject date null
  ---
  duration_ms: 0.058327
  type: 'test'
  ...
# Subtest: reject date undefined
ok 25 - reject date undefined
  ---
  duration_ms: 0.050815
  type: 'test'
  ...
# Subtest: reject date 123
ok 26 - reject date 123
  ---
  duration_ms: 0.045898
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 27 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.095303
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 28 - deterministic and increasing timestamps
  ---
  duration_ms: 0.218727
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 29 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.364946
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 30 - reject JSON ""
  ---
  duration_ms: 0.062924
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 31 - reject JSON "  "
  ---
  duration_ms: 0.036315
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 32 - reject JSON "{"
  ---
  duration_ms: 0.084456
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 33 - reject JSON "{}"
  ---
  duration_ms: 0.228982
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 34 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.044065
  type: 'test'
  ...
# Subtest: reject JSON null
ok 35 - reject JSON null
  ---
  duration_ms: 0.032038
  type: 'test'
  ...
# Subtest: empty array is valid
ok 36 - empty array is valid
  ---
  duration_ms: 0.088482
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 37 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.284215
  type: 'test'
  ...
# Subtest: fetch success
ok 38 - fetch success
  ---
  duration_ms: 0.202142
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 39 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.65663
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 40 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.148842
  type: 'test'
  ...
# Subtest: scheduler remains a stub
ok 41 - scheduler remains a stub
  ---
  duration_ms: 1.500922
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 42 - Node test runner executes ES modules
  ---
  duration_ms: 0.784782
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 43 - statusStore remains a stub
  ---
  duration_ms: 1.452414
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 44 - summary remains a stub
  ---
  duration_ms: 1.07773
  type: 'test'
  ...
# Subtest: renders source, counts, version, invalid labels and errors as text
ok 45 - renders source, counts, version, invalid labels and errors as text
  ---
  duration_ms: 3.02542
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 46 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.712107
  type: 'test'
  ...
# Subtest: missing id
ok 47 - missing id
  ---
  duration_ms: 0.332968
  type: 'test'
  ...
# Subtest: missing staff
ok 48 - missing staff
  ---
  duration_ms: 0.130385
  type: 'test'
  ...
# Subtest: missing client
ok 49 - missing client
  ---
  duration_ms: 0.17349
  type: 'test'
  ...
# Subtest: missing city
ok 50 - missing city
  ---
  duration_ms: 0.199088
  type: 'test'
  ...
# Subtest: missing start
ok 51 - missing start
  ---
  duration_ms: 0.257735
  type: 'test'
  ...
# Subtest: missing end
ok 52 - missing end
  ---
  duration_ms: 0.144486
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 53 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.670902
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 54 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.477604
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 55 - client : EMPTY_FIELD
  ---
  duration_ms: 0.319958
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 56 - city   : EMPTY_FIELD
  ---
  duration_ms: 1.256658
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 57 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.085207
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 58 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.051978
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 59 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.047622
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 60 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.166148
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 61 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.139949
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 62 - start bad: INVALID_DATE
  ---
  duration_ms: 0.073369
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 63 - end bad: INVALID_DATE
  ---
  duration_ms: 0.152688
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 64 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.058758
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 65 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.046319
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 66 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.042624
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 67 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.04016
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 68 - one minute duration valid
  ---
  duration_ms: 0.071477
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 69 - both dates bad, no chronology error
  ---
  duration_ms: 0.06704
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 70 - multiple errors reported
  ---
  duration_ms: 0.335812
  type: 'test'
  ...
# Subtest: invalid record null
ok 71 - invalid record null
  ---
  duration_ms: 0.182273
  type: 'test'
  ...
# Subtest: invalid record []
ok 72 - invalid record []
  ---
  duration_ms: 0.054171
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 73 - invalid record "text"
  ---
  duration_ms: 0.036574
  type: 'test'
  ...
# Subtest: invalid record 12
ok 74 - invalid record 12
  ---
  duration_ms: 0.037686
  type: 'test'
  ...
# Subtest: input not mutated
ok 75 - input not mutated
  ---
  duration_ms: 0.326148
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 76 - sample only id 7 invalid
  ---
  duration_ms: 0.332156
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 77 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.403683
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 78 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.235822
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 79 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.146458
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 80 - package and application versions match SemVer
  ---
  duration_ms: 1.417317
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
# duration_ms 295.409327

```

## 6. Failures and fixes
No automated test failures. Direct Git DNS failure prevented remote push. Chromium headless file URL attempt timed out (exit 124, no DOM output); actual browser behavior NOT VERIFIED. Added a var restriction to avoid classic-script redeclaration and expanded upload assertions before final passing run; these were proactive improvements, not failed tests.

## 7. Changes by file
| File | Created/Modified | What and why | Commit hash |
|---|---|---|---|
| `CHANGELOG.md` | Modified | Release entry | `5d7feba` |
| `README.md` | Modified | Direct-open and build instructions | `5d7feba` |
| `css/style.css` | Modified | Table styling | `5d7feba` |
| `dist/app.bundle.js` | Created | Generated classic bundle | `5d7feba` |
| `index.html` | Modified | Table and classic script | `5d7feba` |
| `js/app.js` | Modified | Shared validation path | `5d7feba` |
| `js/loader.js` | Modified | Safe normalization and embedded startup | `5d7feba` |
| `js/ui.js` | Modified | Safe table rendering and counts | `5d7feba` |
| `js/validator.js` | Modified | Pure R4 rules | `5d7feba` |
| `js/version.js` | Modified | Version bump | `5d7feba` |
| `package.json` | Modified | Version and build command | `5d7feba` |
| `scripts/build.js` | Created | Deterministic restricted bundler | `5d7feba` |
| `test-support/dom.js` | Created | Fake DOM | `6504907` |
| `tests/app.test.js` | Modified | Upload and startup regression | `6504907` |
| `tests/build.test.js` | Created | Bundle tests | `6504907` |
| `tests/ui.test.js` | Modified | Text and counts | `6504907` |
| `tests/validator.test.js` | Modified | R4 tests | `6504907` |
| `tests/version.test.js` | Modified | Bundle version check | `6504907` |
| `reports/phase-2-report.md` | Created | Evidence and release report | Report commit (self hash cannot be embedded) |

`git diff --stat v0.1.0 HEAD` before report commit:
```text
CHANGELOG.md            |  11 +++
 README.md               |   8 +-
 css/style.css           |   6 ++
 dist/app.bundle.js      | 191 ++++++++++++++++++++++++++++++++++++++++++++++++
 index.html              |   7 +-
 js/app.js               |   9 ++-
 js/loader.js            |   7 +-
 js/ui.js                |  24 +++++-
 js/validator.js         |  45 +++++++++++-
 js/version.js           |   2 +-
 package.json            |   7 +-
 scripts/build.js        |  35 +++++++++
 test-support/dom.js     |   8 ++
 tests/app.test.js       |  41 +++++++----
 tests/build.test.js     |  28 +++++++
 tests/ui.test.js        |  24 ++++--
 tests/validator.test.js |  43 ++++++++++-
 tests/version.test.js   |   1 +
 18 files changed, 459 insertions(+), 38 deletions(-)
```

## 8. Files
Asterisk marks new/changed files.
```text
.gitignore
CHANGELOG.md *
README.md *
css/style.css *
data/visits.json
dist/app.bundle.js *
index.html *
js/app.js *
js/loader.js *
js/scheduler.js
js/statusStore.js
js/summary.js
js/ui.js *
js/validator.js *
js/version.js *
package.json *
reports/phase-1-report.md
scripts/build.js *
test-support/dom.js *
tests/app.test.js *
tests/build.test.js *
tests/loader.test.js
tests/scheduler.test.js
tests/smoke.test.js
tests/statusStore.test.js
tests/summary.test.js
tests/ui.test.js *
tests/validator.test.js *
tests/version.test.js *
reports/phase-2-report.md *
```

## 9. Manual verification
Double-click index.html, no server. Expect Source: embedded sample; 8 visits; 7 valid, 1 invalid; ID 7 Invalid: end must be strictly after start; v0.2.0. Upload this JSON:
```json
[{"id":1,"staff":"Ali","client":"A","city":"Ipoh","start":"2026-12-08 09:00","end":"2026-12-08 10:00"},{"id":1,"staff":"Ali","client":"B","start":"2026-12-08 10:00","end":"2026-12-08 11:00"}]
```
Expect uploaded, 2 visits, 0 valid, 2 invalid; both duplicate ID 1, second city required. VM and fake DOM tests PASS. Actual startup, rendering and file picker upload in a real browser: NOT VERIFIED.

## 10. Assumptions and deviations
Plain objects only (including null prototype); all six fields required; null/undefined are missing; IDs positive integer numbers; text nonblank after trim without changing input; dates reuse loader issues; end strictly after start only if both parsed; unknown fields ignored; all applicable errors collected. Invalid numeric IDs use WRONG_TYPE; duplicate checking applies to valid positive integer IDs only. Nonobject records receive INVALID_RECORD. Normalization excludes non-plain objects. Browser source changed from ES modules to classic IIFE; embedded default on all protocols, explicit fetch API remains for tests. DOM nodes created via createElement/appendChild; data assigned only via textContent. Bundler supports project single-line named imports and declaration exports, not arbitrary JS module syntax; var declarations rejected by a conservative regex; lexical collisions checked by strict block compilation. Baseline stub test intentionally replaced and app/UI/version assertions updated for new requirements; unchanged regression tests retained. Local snapshot Git history differs from origin.

## 11. Known limitations
- Rebuild after changing JS; restricted bundler is not a general JavaScript parser.
- Startup does not fetch visits.json; embedded data must stay synchronized (regression test checks equality).
- Browser verification and GitHub publication outstanding.
- No schedule sorting/grouping, overlap, travel gap or Done/Late logic.

## 12. Next step — Phase 3 (R1 Schedule)
Target 0.3.0; branch phase-3-schedule. Group by staff, sort valid visits by start timestamp with deterministic ties, present schedule and keep validation errors visible. Test grouping, chronology, ties, invalid exclusion, immutability, empty list, UI, bundle and version. Planned files: js/scheduler.js, js/app.js, js/ui.js, index.html, css/style.css, tests/scheduler.test.js, tests/app.test.js, tests/ui.test.js, tests/build.test.js, package.json, js/version.js, CHANGELOG.md, dist/app.bundle.js, reports/phase-3-report.md. Risks: invalid records leaking into schedules, mutating original order, stale bundle, remote history mismatch. Not started.

## 13. Checklist
- [x] Phase 1 baseline 42 tests pass
- [x] Final 80 tests pass
- [x] Bundle up to date
- [x] Files listed
- [x] Manual check described
- [x] No later-phase logic
- [x] Version consistent
- [ ] Browser verified
- [ ] Tag v0.2.0 pushed
- [ ] Branch and report pushed
- [x] Local Git status clean after report commit (verified separately)
