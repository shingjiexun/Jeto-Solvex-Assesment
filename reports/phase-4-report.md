# Phase 4 — R2 Overlap Detection (Field Visit Planner)

## 1. Summary

Phase 4 implements the assessment's second requirement: flag overlapping visits for the same staff member. It detects every conflicting pair of valid visits, including nested, non-adjacent and cross-midnight intervals, with touching endpoints allowed. The application flags both visits with all conflicting IDs while preserving the staff schedule, validation counts, invalid records and no-server bundle. The Phase 3 baseline passed 94/94 tests; Phase 4 passed 108/108 tests. Version 0.4.0 is prepared in an isolated copy; **NOT PUSHED / NOT VERIFIED ON ORIGIN**.

## 2. Repository details

- Repository: `shingjiexun/Jeto-Solvex-Assesment` — https://github.com/shingjiexun/Jeto-Solvex-Assesment
- Base: latest `phase-3-schedule`; remote release `v0.3.0` and branch both resolve to `ed39d3d055c298d343b63d6305ad043e72308c67` (GitHub comparison, identical, ahead 0, behind 0).
- Current branch in isolated copy: `phase-4-overlap`.
- Local working directory: `/mnt/data/phase4-work`. User's Windows directory is inaccessible.
- Version/target tag: `0.4.0` / `v0.4.0` (local only). Remote branch/tag NOT PUSHED / NOT VERIFIED ON ORIGIN.
- Remote Phase 3 file comparison was previously performed at the same immutable commit. All 32 files in the recovered isolated baseline were hashed again and match those previously retrieved remote SHA-1 values (see tree below). No differences in the baseline.
- Direct `git ls-remote --heads --tags origin` in the source copy failed: `fatal: unable to access 'https://github.com/shingjiexun/Jeto-Solvex-Assesment.git/': Could not resolve host: github.com`. Connector comparison succeeded instead.
- Additional discovery: GitHub reports `phase-2-validation` and `phase-3-schedule` currently identical at the Phase 3 commit. This indicates Phase 2's branch was advanced. The `v0.2.0` tag was previously verified as the original Phase 2 release. No remote correction, reset, merge or push was attempted.

### Local commits (from isolated copy, not in user's repo)

| Hash | Message |
|---|---|
| `6792661a7551d4de888b95993ec75a9b1106cc6c` | Document Phase 3 and preserve full test output (baseline) |
| `41e04de1752baa23334cc14c37296aba95406e8f` | Implement same-staff overlap detection and flags |
| `18176d22fa845b3e26af0f6aeff416735e4f8f27` | Test overlap boundaries, nested intervals and offline rendering |
| Final documentation commit (external evidence) | Document Phase 4 and preserve full test output |

This report is included in the final tagged commit; its own commit hash cannot be embedded in itself without changing that hash. Final actual Git log, tag target, status and diff are provided in `phase4-git-output.txt` outside the repository and in chat. All local hashes differ from user-side commits. The local annotated tag is created only after the report commit; verify its target and remote publication using the commands in section 9.

### Pre-flight actual local output

```text
$ git rev-parse --show-toplevel
/mnt/data/phase4-work
$ git status
On branch phase-3-schedule
nothing to commit, working tree clean
$ git branch --show-current
phase-3-schedule
$ git hash-object dist/app.bundle.js
0ee19dcb05ad955bc660fe172069301e9645ad42
$ npm run build
> field-visit-planner@0.3.0 build
> node scripts/build.js
Built dist/app.bundle.js (11465 bytes)
$ node --test
1..94
# tests 94
# suites 0
# pass 94
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 281.223366
$ git hash-object dist/app.bundle.js
0ee19dcb05ad955bc660fe172069301e9645ad42
$ git switch -c phase-4-overlap
Switched to a new branch 'phase-4-overlap'
```

### Baseline Git blob manifest (actual local `git ls-tree -r v0.3.0`)

```text
100644 blob 0298680844cea87be54d13ea9598acc6e6ad7916	.gitignore
100644 blob d0b47502065ed8ac3a87102dda2f16ab15bd08b1	CHANGELOG.md
100644 blob 5a46d3d17f1bcf409e65decf40615a121d2fa4f1	README.md
100644 blob a5c9c1b23b557fc5402927c9be360afb6661e246	css/style.css
100644 blob 4d5e50e068d50a2deaf486eebb89d3fc6b02a598	data/visits.json
100644 blob 0ee19dcb05ad955bc660fe172069301e9645ad42	dist/app.bundle.js
100644 blob 04477d2eb1f83e5982c80e60b0fd528f2de65c89	index.html
100644 blob ca5a828c0c9153f94aad899075a4a656bf4aa8a1	js/app.js
100644 blob 256220f6413e6737ca4bfbac7a3a7e4a32a66848	js/loader.js
100644 blob 71d60b40fae544ae61d44ec397e80c0165f0913b	js/scheduler.js
100644 blob 2c56300a6fa5dc9ff1cec3d52d18dbcece07ff78	js/statusStore.js
100644 blob 2c56300a6fa5dc9ff1cec3d52d18dbcece07ff78	js/summary.js
100644 blob 334690276167ad284424e16513c099ef1803cf4a	js/ui.js
100644 blob c0bcce33774f6630fd6731ea3e0ffb04f3a287d7	js/validator.js
100644 blob 8d2413d4a14b5fd4adf5de6bf2e32a81bf6cfa91	js/version.js
100644 blob d8831a5a80537eb27a85be85976479e42e08f6d0	package.json
100644 blob 8c60652f8151a06d6c420c66275d65cb05ec637f	reports/phase-1-report.md
100644 blob 886ea833304586007e108c9fef74242e8d3de9ea	reports/phase-2-report.md
100644 blob 3f3ab04a19bfa9fa850648c2175c3d6a59d9b91b	reports/phase-3-report.md
100644 blob f17fffd429540782db6840fd5e0079a9b7314ee1	reports/phase-3-test-output.txt
100644 blob 09440efdbb615b53fc3ce11d6780a1ecb1410f21	scripts/build.js
100644 blob 2c9cf59f0d0dbfc5c3e845a0b5aba91c25207e05	test-support/dom.js
100644 blob 99e59580d4d22e766802792d0a0c5767a1e11ed1	tests/app.test.js
100644 blob ef4b9b3a667d0d2f435b22e6035b55ac4d34e01f	tests/build.test.js
100644 blob 7a61e763ba9e17cef9a6acb154e5582a93f3262c	tests/loader.test.js
100644 blob 6f0aef14c47ee603c6f28d8572ac53adc796554e	tests/scheduler.test.js
100644 blob 03dfbc077f7225f88ee015107beeeed545f223d7	tests/smoke.test.js
100644 blob c0d4cc23baadf164e344a75f8868c3f27323ccae	tests/statusStore.test.js
100644 blob 9d82d9bde3d1000e872b13692cb734393e795800	tests/summary.test.js
100644 blob 032872732e6451f18fdbb6237b06c15f421a65da	tests/ui.test.js
100644 blob fa1a01ab0782817a8562e5cb2de77f505577ee5d	tests/validator.test.js
100644 blob b9836ac6a6a514203b3bead22193ba84f3274ba9	tests/version.test.js
```

## 3. What was done

1. Reopened the assessment PDF and verified R2: flag overlapping visits for the same staff member.
2. Verified the Phase 3 branch/tag and matched the existing isolated copy to the previously verified 32-file remote manifest.
3. Rebuilt Phase 3 and ran all 94 baseline tests before edits; bundle hash unchanged.
4. Created a separate local `phase-4-overlap` branch in a copied Git repository.
5. Added pure `detectOverlaps(schedules)` in `js/overlap.js` using R1's sorted valid staff schedules.
6. Flattened each staff's day sections, so visits crossing midnight are checked across dates.
7. Compared every potentially overlapping pair, not just adjacent visits. Stop the inner scan once a later start is at or after the earlier end.
8. Added symmetric flags; partner IDs sorted numerically; one entry per pair; only flagged IDs present in the returned `Map`.
9. Reused R1 trimmed, case-sensitive staff grouping; different staff do not conflict.
10. Kept validation separate: invalid visits (including duplicate IDs) stay in R4 invalid lists, never influence R2.
11. Wired overlap analysis into initial load and each successful upload, with no shared mutable conflict state.
12. Added visible `Overlap — conflicting visit IDs: ...` text using textContent and CSS.
13. Preserved visit text, schedule/date order, counts, source, invalid messages, no-server mode and upload handling.
14. Added overlap module to the existing classic bundle build order.
15. Bumped version in package.json and js/version.js; updated README and CHANGELOG, rebuilt bundle.
16. Added 14 overlap tests and expanded four existing integration/UI/build/version test files without removing earlier tests.
17. Ran first and final 108-test suites; saved final raw TAP output; committed implementation and tests locally.
18. Prepared report, full source Markdown, changed-files ZIP and local Git evidence. No remote files modified.

## 4. What was tested

The following table lists the individual tests in the final TAP output (108). Existing tests are retained; four files have additional assertions or updated version checks.

| Test file | Test name | Purpose |
|---|---|---|
| `app.test.js` | initialization and upload share parsing, validation and schedule rebuilding | Startup, upload, new flags and stale-flag removal. |
| `build.test.js` | deterministic bundle matches fresh build | Deterministic classic build, no-fetch startup, HTML and collision checking. |
| `build.test.js` | classic script has no module statements and parses | Deterministic classic build, no-fetch startup, HTML and collision checking. |
| `build.test.js` | bundle starts with no fetch and validates embedded sample | Deterministic classic build, no-fetch startup, HTML and collision checking. |
| `build.test.js` | HTML uses local classic bundle | Deterministic classic build, no-fetch startup, HTML and collision checking. |
| `build.test.js` | duplicate top-level declarations fail build | Deterministic classic build, no-fetch startup, HTML and collision checking. |
| `loader.test.js` | valid date and leap day | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-02-29 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "1900-02-29 00:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026/12/08 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-08T09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-08" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-08 09:00:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-13-08 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-00-08 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-00 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-32 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-02-30 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-04-31 09:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-08 24:00" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-08 09:60" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "   " | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date null | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date undefined | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date 123 | Parsing, normalization and loading regression. |
| `loader.test.js` | reject date "2026-12-08 09:00\\n" | Parsing, normalization and loading regression. |
| `loader.test.js` | deterministic and increasing timestamps | Parsing, normalization and loading regression. |
| `loader.test.js` | sample has eight visits; record 7 has no parse issues | Parsing, normalization and loading regression. |
| `loader.test.js` | reject JSON "" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject JSON "  " | Parsing, normalization and loading regression. |
| `loader.test.js` | reject JSON "{" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject JSON "{}" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject JSON "\\"hello\\"" | Parsing, normalization and loading regression. |
| `loader.test.js` | reject JSON null | Parsing, normalization and loading regression. |
| `loader.test.js` | empty array is valid | Parsing, normalization and loading regression. |
| `loader.test.js` | raw unchanged and bad date recorded | Parsing, normalization and loading regression. |
| `loader.test.js` | fetch success | Parsing, normalization and loading regression. |
| `loader.test.js` | network and HTTP failure use matching embedded sample | Parsing, normalization and loading regression. |
| `loader.test.js` | malformed fetched data reports error instead of masking it | Parsing, normalization and loading regression. |
| `overlap.test.js` | sample flags only Ali visits 1 and 2 in both directions | Sample flags IDs 1 and 2 only, reciprocally. |
| `overlap.test.js` | partial overlap flags both visits regardless of input order | Unsorted input normalizes through scheduler; both visits flagged. |
| `overlap.test.js` | touching endpoints and positive gaps are not conflicts | Half-open intervals: no overlap at equal boundaries or positive gaps. |
| `overlap.test.js` | nested non-adjacent visits all conflict with the containing interval | Long interval conflicts with both nested visits, even non-adjacent. |
| `overlap.test.js` | identical intervals and equal starts flag every pair exactly once | Equal starts and identical times enumerate all pairs once. |
| `overlap.test.js` | overlap chains do not flag non-overlapping endpoints | Do not infer transitive conflicts. |
| `overlap.test.js` | different staff and case-distinct staff do not conflict; trimmed names do | Reuse trimmed, case-sensitive staff identity. |
| `overlap.test.js` | different cities do not prevent same-staff overlap detection | Same-staff overlaps apply regardless of city. |
| `overlap.test.js` | cross-midnight overlaps are detected across start-date sections | Flatten date sections to detect cross-midnight conflicts. |
| `overlap.test.js` | cross-midnight touching and separate dates are not conflicts | No false positives at midnight or on separate dates. |
| `overlap.test.js` | invalid records including both duplicate IDs are excluded | Exclude invalid records including duplicate IDs. |
| `overlap.test.js` | empty, single and all-invalid schedules have no overlaps | Empty and single-item edge cases. |
| `overlap.test.js` | analysis does not mutate schedules, visit objects or errors | Deep-freeze schedules and compare with snapshot. |
| `overlap.test.js` | conflict lists are numerically sorted, unique and fresh on every analysis | Sorted unique partner IDs and fresh results on each call. |
| `scheduler.test.js` | sample schedules and invalid record 7 | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | unsorted input sorts and sorted input remains ordered | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | start ties use end then id for all six permutations | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | dates group and sort across days | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | midnight crossing uses start date and displays end date | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | staff groups trim names, preserve case, and separate identical times | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | staff order compares Unicode code points, not locale or UTF-16 units | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | invalid staff records retain original order and errors | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | missing blank non-string staff and non-object records are unassigned | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | duplicate IDs remain invalid in their staff sections | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | all invalid records have no timeline | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | single visit and empty input | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | scheduler does not mutate input or visit objects | R1 grouping, sorting, formatting and immutability regression. |
| `scheduler.test.js` | formatting uses fixed UTC timestamps independent of timezone | R1 grouping, sorting, formatting and immutability regression. |
| `smoke.test.js` | Node test runner executes ES modules | Node ES module test runner. |
| `statusStore.test.js` | statusStore remains a stub | Later status module remains a stub. |
| `summary.test.js` | summary remains a stub | Later daily summary remains a stub. |
| `ui.test.js` | renders sample staff schedules, dates, IDs and invalid error | Safe rendering, counts, staff, validation and overlap text. |
| `ui.test.js` | renders literal HTML-like staff and client text, count grammar, empty and errors | Safe rendering, counts, staff, validation and overlap text. |
| `validator.test.js` | valid record passes; unknown field ignored | R4 field and chronology validation regression. |
| `validator.test.js` | missing id | R4 field and chronology validation regression. |
| `validator.test.js` | missing staff | R4 field and chronology validation regression. |
| `validator.test.js` | missing client | R4 field and chronology validation regression. |
| `validator.test.js` | missing city | R4 field and chronology validation regression. |
| `validator.test.js` | missing start | R4 field and chronology validation regression. |
| `validator.test.js` | missing end | R4 field and chronology validation regression. |
| `validator.test.js` | staff null: MISSING_FIELD | R4 field and chronology validation regression. |
| `validator.test.js` | staff undefined: MISSING_FIELD | R4 field and chronology validation regression. |
| `validator.test.js` | client : EMPTY_FIELD | R4 field and chronology validation regression. |
| `validator.test.js` | city   : EMPTY_FIELD | R4 field and chronology validation regression. |
| `validator.test.js` | id 1: WRONG_TYPE | R4 field and chronology validation regression. |
| `validator.test.js` | id 1.5: WRONG_TYPE | R4 field and chronology validation regression. |
| `validator.test.js` | id 0: WRONG_TYPE | R4 field and chronology validation regression. |
| `validator.test.js` | id -1: WRONG_TYPE | R4 field and chronology validation regression. |
| `validator.test.js` | staff 1: WRONG_TYPE | R4 field and chronology validation regression. |
| `validator.test.js` | start bad: INVALID_DATE | R4 field and chronology validation regression. |
| `validator.test.js` | end bad: INVALID_DATE | R4 field and chronology validation regression. |
| `validator.test.js` | start 2026-02-30 09:00: INVALID_DATE | R4 field and chronology validation regression. |
| `validator.test.js` | end 2026-12-08 24:00: INVALID_DATE | R4 field and chronology validation regression. |
| `validator.test.js` | end 2026-12-08 08:59: END_NOT_AFTER_START | R4 field and chronology validation regression. |
| `validator.test.js` | end 2026-12-08 09:00: END_NOT_AFTER_START | R4 field and chronology validation regression. |
| `validator.test.js` | one minute duration valid | R4 field and chronology validation regression. |
| `validator.test.js` | both dates bad, no chronology error | R4 field and chronology validation regression. |
| `validator.test.js` | multiple errors reported | R4 field and chronology validation regression. |
| `validator.test.js` | invalid record null | R4 field and chronology validation regression. |
| `validator.test.js` | invalid record [] | R4 field and chronology validation regression. |
| `validator.test.js` | invalid record "text" | R4 field and chronology validation regression. |
| `validator.test.js` | invalid record 12 | R4 field and chronology validation regression. |
| `validator.test.js` | input not mutated | R4 field and chronology validation regression. |
| `validator.test.js` | sample only id 7 invalid | R4 field and chronology validation regression. |
| `validator.test.js` | 2 duplicate ids all flagged | R4 field and chronology validation regression. |
| `validator.test.js` | 3 duplicate ids all flagged | R4 field and chronology validation regression. |
| `validator.test.js` | order preserved, mixed counts, empty list | R4 field and chronology validation regression. |
| `version.test.js` | package and application versions match SemVer | Version 0.4.0 across package, module and bundle. |

## 5. Test results

Node.js v22.16.0, npm 10.9.2, Git 2.47.3. Node built-in `node:test`, `node:assert/strict`, `node:vm` and fake DOM; zero runtime or test dependencies added.

Actual commands: `npm run build`, `node --test` (redirected to the raw output file).

```text
> field-visit-planner@0.4.0 build
> node scripts/build.js
Built dist/app.bundle.js (12831 bytes)
```

| Metric | Phase 3 baseline | Phase 4 final |
|---|---:|---:|
| Total tests | 94 | 108 |
| Passed | 94 | 108 |
| Failed | 0 | 0 |
| Skipped | 0 | 0 |
| Cancelled | 0 | 0 |
| TODO | 0 | 0 |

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
| `ui.test.js` | PASS | 2/2 |
| `validator.test.js` | PASS | 34/34 |
| `version.test.js` | PASS | 1/1 |
| Total | PASS | 108/108 |

Actual final TAP summary:

```text
1..108
# tests 108
# suites 0
# pass 108
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 263.14343
```

Bundle size: **12831 bytes**. Git blob SHA-1: `8d0b12a95babdbd81a8826836b92ebe3eb67b20f`. Deterministic fresh-build equality, classic script parsing, no import/export, VM startup without fetch, sample staff order, overlap flags and version all passed. Real browser is NOT VERIFIED.

Sample data expected and automatically asserted: Ali ID 1 conflicts with 2, ID 2 conflicts with 1. Ali ID 3 remains unflagged by R2; Mei Ling IDs 4 and 5 touch exactly and are not overlapping, ID 6 also unflagged. Ravi ID 7 remains invalid with the existing chronology error; ID 8 has no overlap. Counts remain 8 total, 7 valid, 1 invalid. R2 flags are distinct from validity.

### Full raw Phase 3 baseline TAP output (before editing)

```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 5.919004
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 2 - deterministic bundle matches fresh build
  ---
  duration_ms: 6.486775
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 3 - classic script has no module statements and parses
  ---
  duration_ms: 0.408805
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 4 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 9.401772
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 5 - HTML uses local classic bundle
  ---
  duration_ms: 0.361515
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 6 - duplicate top-level declarations fail build
  ---
  duration_ms: 0.995524
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 7 - valid date and leap day
  ---
  duration_ms: 2.516336
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 8 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.322658
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 9 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.265893
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 10 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.186926
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 11 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.295107
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 12 - reject date "2026-12-08"
  ---
  duration_ms: 0.217211
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 13 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.307355
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 14 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.218353
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 15 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.60054
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 16 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.711624
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 17 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.348476
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 18 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 1.294006
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 19 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.083714
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 20 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.073559
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 21 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.078116
  type: 'test'
  ...
# Subtest: reject date ""
ok 22 - reject date ""
  ---
  duration_ms: 0.072096
  type: 'test'
  ...
# Subtest: reject date "   "
ok 23 - reject date "   "
  ---
  duration_ms: 0.062282
  type: 'test'
  ...
# Subtest: reject date null
ok 24 - reject date null
  ---
  duration_ms: 0.063594
  type: 'test'
  ...
# Subtest: reject date undefined
ok 25 - reject date undefined
  ---
  duration_ms: 0.063794
  type: 'test'
  ...
# Subtest: reject date 123
ok 26 - reject date 123
  ---
  duration_ms: 0.065477
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 27 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.061542
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 28 - deterministic and increasing timestamps
  ---
  duration_ms: 0.209981
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 29 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.4049
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 30 - reject JSON ""
  ---
  duration_ms: 0.104475
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 31 - reject JSON "  "
  ---
  duration_ms: 0.07414
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 32 - reject JSON "{"
  ---
  duration_ms: 0.112466
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 33 - reject JSON "{}"
  ---
  duration_ms: 0.070314
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 34 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.072848
  type: 'test'
  ...
# Subtest: reject JSON null
ok 35 - reject JSON null
  ---
  duration_ms: 0.066289
  type: 'test'
  ...
# Subtest: empty array is valid
ok 36 - empty array is valid
  ---
  duration_ms: 0.134259
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 37 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.39126
  type: 'test'
  ...
# Subtest: fetch success
ok 38 - fetch success
  ---
  duration_ms: 0.377289
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 39 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.974854
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 40 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.226085
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 41 - sample schedules and invalid record 7
  ---
  duration_ms: 3.768279
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 42 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.508372
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 43 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.651856
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 44 - dates group and sort across days
  ---
  duration_ms: 0.384769
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 45 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.374554
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 46 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 1.327506
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 47 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.308236
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 48 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.25629
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 49 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.476846
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 50 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.743131
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 51 - all invalid records have no timeline
  ---
  duration_ms: 0.259445
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 52 - single visit and empty input
  ---
  duration_ms: 0.176621
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 53 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.394374
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 54 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.141981
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 55 - Node test runner executes ES modules
  ---
  duration_ms: 0.587089
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 56 - statusStore remains a stub
  ---
  duration_ms: 1.210672
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 57 - summary remains a stub
  ---
  duration_ms: 1.245254
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 58 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 4.005461
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 59 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 0.909247
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 60 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.764763
  type: 'test'
  ...
# Subtest: missing id
ok 61 - missing id
  ---
  duration_ms: 0.428885
  type: 'test'
  ...
# Subtest: missing staff
ok 62 - missing staff
  ---
  duration_ms: 0.179897
  type: 'test'
  ...
# Subtest: missing client
ok 63 - missing client
  ---
  duration_ms: 0.151625
  type: 'test'
  ...
# Subtest: missing city
ok 64 - missing city
  ---
  duration_ms: 0.260696
  type: 'test'
  ...
# Subtest: missing start
ok 65 - missing start
  ---
  duration_ms: 0.20312
  type: 'test'
  ...
# Subtest: missing end
ok 66 - missing end
  ---
  duration_ms: 0.225023
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 67 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.829167
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 68 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.433021
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 69 - client : EMPTY_FIELD
  ---
  duration_ms: 0.51351
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 70 - city   : EMPTY_FIELD
  ---
  duration_ms: 1.010667
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 71 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.08099
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 72 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.051366
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 73 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.078737
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 74 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.050044
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 75 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.178614
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 76 - start bad: INVALID_DATE
  ---
  duration_ms: 0.071306
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 77 - end bad: INVALID_DATE
  ---
  duration_ms: 0.049082
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 78 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.041341
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 79 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.04022
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 80 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.038286
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 81 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.036855
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 82 - one minute duration valid
  ---
  duration_ms: 0.065366
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 83 - both dates bad, no chronology error
  ---
  duration_ms: 0.100659
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 84 - multiple errors reported
  ---
  duration_ms: 0.072788
  type: 'test'
  ...
# Subtest: invalid record null
ok 85 - invalid record null
  ---
  duration_ms: 0.062523
  type: 'test'
  ...
# Subtest: invalid record []
ok 86 - invalid record []
  ---
  duration_ms: 0.037385
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 87 - invalid record "text"
  ---
  duration_ms: 0.031196
  type: 'test'
  ...
# Subtest: invalid record 12
ok 88 - invalid record 12
  ---
  duration_ms: 0.033239
  type: 'test'
  ...
# Subtest: input not mutated
ok 89 - input not mutated
  ---
  duration_ms: 0.312362
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 90 - sample only id 7 invalid
  ---
  duration_ms: 0.323579
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 91 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.312092
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 92 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.13543
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 93 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.206927
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 94 - package and application versions match SemVer
  ---
  duration_ms: 1.236941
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
# duration_ms 281.223366
```

### Full raw Phase 4 final TAP output (also saved in reports/phase-4-test-output.txt)

```text
TAP version 13
# Subtest: initialization and upload share parsing, validation and schedule rebuilding
ok 1 - initialization and upload share parsing, validation and schedule rebuilding
  ---
  duration_ms: 5.671738
  type: 'test'
  ...
# Subtest: deterministic bundle matches fresh build
ok 2 - deterministic bundle matches fresh build
  ---
  duration_ms: 5.047364
  type: 'test'
  ...
# Subtest: classic script has no module statements and parses
ok 3 - classic script has no module statements and parses
  ---
  duration_ms: 0.389597
  type: 'test'
  ...
# Subtest: bundle starts with no fetch and validates embedded sample
ok 4 - bundle starts with no fetch and validates embedded sample
  ---
  duration_ms: 11.521079
  type: 'test'
  ...
# Subtest: HTML uses local classic bundle
ok 5 - HTML uses local classic bundle
  ---
  duration_ms: 0.41166
  type: 'test'
  ...
# Subtest: duplicate top-level declarations fail build
ok 6 - duplicate top-level declarations fail build
  ---
  duration_ms: 1.259335
  type: 'test'
  ...
# Subtest: valid date and leap day
ok 7 - valid date and leap day
  ---
  duration_ms: 1.664515
  type: 'test'
  ...
# Subtest: reject date "2026-02-29 09:00"
ok 8 - reject date "2026-02-29 09:00"
  ---
  duration_ms: 0.247998
  type: 'test'
  ...
# Subtest: reject date "1900-02-29 00:00"
ok 9 - reject date "1900-02-29 00:00"
  ---
  duration_ms: 0.086588
  type: 'test'
  ...
# Subtest: reject date "2026/12/08 09:00"
ok 10 - reject date "2026/12/08 09:00"
  ---
  duration_ms: 0.062713
  type: 'test'
  ...
# Subtest: reject date "2026-12-08T09:00"
ok 11 - reject date "2026-12-08T09:00"
  ---
  duration_ms: 0.118475
  type: 'test'
  ...
# Subtest: reject date "2026-12-08"
ok 12 - reject date "2026-12-08"
  ---
  duration_ms: 0.059828
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00:00"
ok 13 - reject date "2026-12-08 09:00:00"
  ---
  duration_ms: 0.123744
  type: 'test'
  ...
# Subtest: reject date "2026-13-08 09:00"
ok 14 - reject date "2026-13-08 09:00"
  ---
  duration_ms: 0.113569
  type: 'test'
  ...
# Subtest: reject date "2026-00-08 09:00"
ok 15 - reject date "2026-00-08 09:00"
  ---
  duration_ms: 0.211864
  type: 'test'
  ...
# Subtest: reject date "2026-12-00 09:00"
ok 16 - reject date "2026-12-00 09:00"
  ---
  duration_ms: 0.291552
  type: 'test'
  ...
# Subtest: reject date "2026-12-32 09:00"
ok 17 - reject date "2026-12-32 09:00"
  ---
  duration_ms: 0.147438
  type: 'test'
  ...
# Subtest: reject date "2026-02-30 09:00"
ok 18 - reject date "2026-02-30 09:00"
  ---
  duration_ms: 0.071676
  type: 'test'
  ...
# Subtest: reject date "2026-04-31 09:00"
ok 19 - reject date "2026-04-31 09:00"
  ---
  duration_ms: 0.852001
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 24:00"
ok 20 - reject date "2026-12-08 24:00"
  ---
  duration_ms: 0.068251
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:60"
ok 21 - reject date "2026-12-08 09:60"
  ---
  duration_ms: 0.035893
  type: 'test'
  ...
# Subtest: reject date ""
ok 22 - reject date ""
  ---
  duration_ms: 0.030335
  type: 'test'
  ...
# Subtest: reject date "   "
ok 23 - reject date "   "
  ---
  duration_ms: 0.027251
  type: 'test'
  ...
# Subtest: reject date null
ok 24 - reject date null
  ---
  duration_ms: 0.026088
  type: 'test'
  ...
# Subtest: reject date undefined
ok 25 - reject date undefined
  ---
  duration_ms: 0.025989
  type: 'test'
  ...
# Subtest: reject date 123
ok 26 - reject date 123
  ---
  duration_ms: 0.025698
  type: 'test'
  ...
# Subtest: reject date "2026-12-08 09:00\\n"
ok 27 - reject date "2026-12-08 09:00\\n"
  ---
  duration_ms: 0.02699
  type: 'test'
  ...
# Subtest: deterministic and increasing timestamps
ok 28 - deterministic and increasing timestamps
  ---
  duration_ms: 0.139406
  type: 'test'
  ...
# Subtest: sample has eight visits; record 7 has no parse issues
ok 29 - sample has eight visits; record 7 has no parse issues
  ---
  duration_ms: 0.238042
  type: 'test'
  ...
# Subtest: reject JSON ""
ok 30 - reject JSON ""
  ---
  duration_ms: 0.057265
  type: 'test'
  ...
# Subtest: reject JSON "  "
ok 31 - reject JSON "  "
  ---
  duration_ms: 0.03349
  type: 'test'
  ...
# Subtest: reject JSON "{"
ok 32 - reject JSON "{"
  ---
  duration_ms: 0.061881
  type: 'test'
  ...
# Subtest: reject JSON "{}"
ok 33 - reject JSON "{}"
  ---
  duration_ms: 0.032208
  type: 'test'
  ...
# Subtest: reject JSON "\\"hello\\""
ok 34 - reject JSON "\\"hello\\""
  ---
  duration_ms: 0.057896
  type: 'test'
  ...
# Subtest: reject JSON null
ok 35 - reject JSON null
  ---
  duration_ms: 0.031978
  type: 'test'
  ...
# Subtest: empty array is valid
ok 36 - empty array is valid
  ---
  duration_ms: 0.07396
  type: 'test'
  ...
# Subtest: raw unchanged and bad date recorded
ok 37 - raw unchanged and bad date recorded
  ---
  duration_ms: 0.24991
  type: 'test'
  ...
# Subtest: fetch success
ok 38 - fetch success
  ---
  duration_ms: 0.192074
  type: 'test'
  ...
# Subtest: network and HTTP failure use matching embedded sample
ok 39 - network and HTTP failure use matching embedded sample
  ---
  duration_ms: 0.559388
  type: 'test'
  ...
# Subtest: malformed fetched data reports error instead of masking it
ok 40 - malformed fetched data reports error instead of masking it
  ---
  duration_ms: 0.137664
  type: 'test'
  ...
# Subtest: sample flags only Ali visits 1 and 2 in both directions
ok 41 - sample flags only Ali visits 1 and 2 in both directions
  ---
  duration_ms: 3.157775
  type: 'test'
  ...
# Subtest: partial overlap flags both visits regardless of input order
ok 42 - partial overlap flags both visits regardless of input order
  ---
  duration_ms: 0.558146
  type: 'test'
  ...
# Subtest: touching endpoints and positive gaps are not conflicts
ok 43 - touching endpoints and positive gaps are not conflicts
  ---
  duration_ms: 0.33147
  type: 'test'
  ...
# Subtest: nested non-adjacent visits all conflict with the containing interval
ok 44 - nested non-adjacent visits all conflict with the containing interval
  ---
  duration_ms: 0.386101
  type: 'test'
  ...
# Subtest: identical intervals and equal starts flag every pair exactly once
ok 45 - identical intervals and equal starts flag every pair exactly once
  ---
  duration_ms: 0.598846
  type: 'test'
  ...
# Subtest: overlap chains do not flag non-overlapping endpoints
ok 46 - overlap chains do not flag non-overlapping endpoints
  ---
  duration_ms: 0.1688
  type: 'test'
  ...
# Subtest: different staff and case-distinct staff do not conflict; trimmed names do
ok 47 - different staff and case-distinct staff do not conflict; trimmed names do
  ---
  duration_ms: 1.025764
  type: 'test'
  ...
# Subtest: different cities do not prevent same-staff overlap detection
ok 48 - different cities do not prevent same-staff overlap detection
  ---
  duration_ms: 2.541653
  type: 'test'
  ...
# Subtest: cross-midnight overlaps are detected across start-date sections
ok 49 - cross-midnight overlaps are detected across start-date sections
  ---
  duration_ms: 0.471077
  type: 'test'
  ...
# Subtest: cross-midnight touching and separate dates are not conflicts
ok 50 - cross-midnight touching and separate dates are not conflicts
  ---
  duration_ms: 0.407793
  type: 'test'
  ...
# Subtest: invalid records including both duplicate IDs are excluded
ok 51 - invalid records including both duplicate IDs are excluded
  ---
  duration_ms: 0.217021
  type: 'test'
  ...
# Subtest: empty, single and all-invalid schedules have no overlaps
ok 52 - empty, single and all-invalid schedules have no overlaps
  ---
  duration_ms: 0.12861
  type: 'test'
  ...
# Subtest: analysis does not mutate schedules, visit objects or errors
ok 53 - analysis does not mutate schedules, visit objects or errors
  ---
  duration_ms: 0.372943
  type: 'test'
  ...
# Subtest: conflict lists are numerically sorted, unique and fresh on every analysis
ok 54 - conflict lists are numerically sorted, unique and fresh on every analysis
  ---
  duration_ms: 0.136472
  type: 'test'
  ...
# Subtest: sample schedules and invalid record 7
ok 55 - sample schedules and invalid record 7
  ---
  duration_ms: 3.820026
  type: 'test'
  ...
# Subtest: unsorted input sorts and sorted input remains ordered
ok 56 - unsorted input sorts and sorted input remains ordered
  ---
  duration_ms: 0.321656
  type: 'test'
  ...
# Subtest: start ties use end then id for all six permutations
ok 57 - start ties use end then id for all six permutations
  ---
  duration_ms: 0.453532
  type: 'test'
  ...
# Subtest: dates group and sort across days
ok 58 - dates group and sort across days
  ---
  duration_ms: 0.252834
  type: 'test'
  ...
# Subtest: midnight crossing uses start date and displays end date
ok 59 - midnight crossing uses start date and displays end date
  ---
  duration_ms: 0.354204
  type: 'test'
  ...
# Subtest: staff groups trim names, preserve case, and separate identical times
ok 60 - staff groups trim names, preserve case, and separate identical times
  ---
  duration_ms: 1.602504
  type: 'test'
  ...
# Subtest: staff order compares Unicode code points, not locale or UTF-16 units
ok 61 - staff order compares Unicode code points, not locale or UTF-16 units
  ---
  duration_ms: 0.500321
  type: 'test'
  ...
# Subtest: invalid staff records retain original order and errors
ok 62 - invalid staff records retain original order and errors
  ---
  duration_ms: 0.292503
  type: 'test'
  ...
# Subtest: missing blank non-string staff and non-object records are unassigned
ok 63 - missing blank non-string staff and non-object records are unassigned
  ---
  duration_ms: 0.414264
  type: 'test'
  ...
# Subtest: duplicate IDs remain invalid in their staff sections
ok 64 - duplicate IDs remain invalid in their staff sections
  ---
  duration_ms: 0.483225
  type: 'test'
  ...
# Subtest: all invalid records have no timeline
ok 65 - all invalid records have no timeline
  ---
  duration_ms: 0.193687
  type: 'test'
  ...
# Subtest: single visit and empty input
ok 66 - single visit and empty input
  ---
  duration_ms: 0.260115
  type: 'test'
  ...
# Subtest: scheduler does not mutate input or visit objects
ok 67 - scheduler does not mutate input or visit objects
  ---
  duration_ms: 0.327555
  type: 'test'
  ...
# Subtest: formatting uses fixed UTC timestamps independent of timezone
ok 68 - formatting uses fixed UTC timestamps independent of timezone
  ---
  duration_ms: 0.207818
  type: 'test'
  ...
# Subtest: Node test runner executes ES modules
ok 69 - Node test runner executes ES modules
  ---
  duration_ms: 1.267586
  type: 'test'
  ...
# Subtest: statusStore remains a stub
ok 70 - statusStore remains a stub
  ---
  duration_ms: 1.020772
  type: 'test'
  ...
# Subtest: summary remains a stub
ok 71 - summary remains a stub
  ---
  duration_ms: 0.928034
  type: 'test'
  ...
# Subtest: renders sample staff schedules, dates, IDs and invalid error
ok 72 - renders sample staff schedules, dates, IDs and invalid error
  ---
  duration_ms: 3.988466
  type: 'test'
  ...
# Subtest: renders literal HTML-like staff and client text, count grammar, empty and errors
ok 73 - renders literal HTML-like staff and client text, count grammar, empty and errors
  ---
  duration_ms: 0.65507
  type: 'test'
  ...
# Subtest: valid record passes; unknown field ignored
ok 74 - valid record passes; unknown field ignored
  ---
  duration_ms: 1.490377
  type: 'test'
  ...
# Subtest: missing id
ok 75 - missing id
  ---
  duration_ms: 0.332342
  type: 'test'
  ...
# Subtest: missing staff
ok 76 - missing staff
  ---
  duration_ms: 0.146197
  type: 'test'
  ...
# Subtest: missing client
ok 77 - missing client
  ---
  duration_ms: 0.145005
  type: 'test'
  ...
# Subtest: missing city
ok 78 - missing city
  ---
  duration_ms: 0.217562
  type: 'test'
  ...
# Subtest: missing start
ok 79 - missing start
  ---
  duration_ms: 0.132917
  type: 'test'
  ...
# Subtest: missing end
ok 80 - missing end
  ---
  duration_ms: 0.131845
  type: 'test'
  ...
# Subtest: staff null: MISSING_FIELD
ok 81 - staff null: MISSING_FIELD
  ---
  duration_ms: 0.682611
  type: 'test'
  ...
# Subtest: staff undefined: MISSING_FIELD
ok 82 - staff undefined: MISSING_FIELD
  ---
  duration_ms: 0.263049
  type: 'test'
  ...
# Subtest: client : EMPTY_FIELD
ok 83 - client : EMPTY_FIELD
  ---
  duration_ms: 0.353894
  type: 'test'
  ...
# Subtest: city   : EMPTY_FIELD
ok 84 - city   : EMPTY_FIELD
  ---
  duration_ms: 0.912031
  type: 'test'
  ...
# Subtest: id 1: WRONG_TYPE
ok 85 - id 1: WRONG_TYPE
  ---
  duration_ms: 0.079467
  type: 'test'
  ...
# Subtest: id 1.5: WRONG_TYPE
ok 86 - id 1.5: WRONG_TYPE
  ---
  duration_ms: 0.050625
  type: 'test'
  ...
# Subtest: id 0: WRONG_TYPE
ok 87 - id 0: WRONG_TYPE
  ---
  duration_ms: 0.04786
  type: 'test'
  ...
# Subtest: id -1: WRONG_TYPE
ok 88 - id -1: WRONG_TYPE
  ---
  duration_ms: 0.045207
  type: 'test'
  ...
# Subtest: staff 1: WRONG_TYPE
ok 89 - staff 1: WRONG_TYPE
  ---
  duration_ms: 0.154259
  type: 'test'
  ...
# Subtest: start bad: INVALID_DATE
ok 90 - start bad: INVALID_DATE
  ---
  duration_ms: 0.098967
  type: 'test'
  ...
# Subtest: end bad: INVALID_DATE
ok 91 - end bad: INVALID_DATE
  ---
  duration_ms: 0.052909
  type: 'test'
  ...
# Subtest: start 2026-02-30 09:00: INVALID_DATE
ok 92 - start 2026-02-30 09:00: INVALID_DATE
  ---
  duration_ms: 0.042773
  type: 'test'
  ...
# Subtest: end 2026-12-08 24:00: INVALID_DATE
ok 93 - end 2026-12-08 24:00: INVALID_DATE
  ---
  duration_ms: 0.041702
  type: 'test'
  ...
# Subtest: end 2026-12-08 08:59: END_NOT_AFTER_START
ok 94 - end 2026-12-08 08:59: END_NOT_AFTER_START
  ---
  duration_ms: 0.079308
  type: 'test'
  ...
# Subtest: end 2026-12-08 09:00: END_NOT_AFTER_START
ok 95 - end 2026-12-08 09:00: END_NOT_AFTER_START
  ---
  duration_ms: 0.042824
  type: 'test'
  ...
# Subtest: one minute duration valid
ok 96 - one minute duration valid
  ---
  duration_ms: 0.06697
  type: 'test'
  ...
# Subtest: both dates bad, no chronology error
ok 97 - both dates bad, no chronology error
  ---
  duration_ms: 0.064515
  type: 'test'
  ...
# Subtest: multiple errors reported
ok 98 - multiple errors reported
  ---
  duration_ms: 0.067099
  type: 'test'
  ...
# Subtest: invalid record null
ok 99 - invalid record null
  ---
  duration_ms: 0.187167
  type: 'test'
  ...
# Subtest: invalid record []
ok 100 - invalid record []
  ---
  duration_ms: 0.041592
  type: 'test'
  ...
# Subtest: invalid record "text"
ok 101 - invalid record "text"
  ---
  duration_ms: 0.032217
  type: 'test'
  ...
# Subtest: invalid record 12
ok 102 - invalid record 12
  ---
  duration_ms: 0.034521
  type: 'test'
  ...
# Subtest: input not mutated
ok 103 - input not mutated
  ---
  duration_ms: 0.247787
  type: 'test'
  ...
# Subtest: sample only id 7 invalid
ok 104 - sample only id 7 invalid
  ---
  duration_ms: 0.340605
  type: 'test'
  ...
# Subtest: 2 duplicate ids all flagged
ok 105 - 2 duplicate ids all flagged
  ---
  duration_ms: 0.166957
  type: 'test'
  ...
# Subtest: 3 duplicate ids all flagged
ok 106 - 3 duplicate ids all flagged
  ---
  duration_ms: 0.08058
  type: 'test'
  ...
# Subtest: order preserved, mixed counts, empty list
ok 107 - order preserved, mixed counts, empty list
  ---
  duration_ms: 0.130152
  type: 'test'
  ...
# Subtest: package and application versions match SemVer
ok 108 - package and application versions match SemVer
  ---
  duration_ms: 0.957298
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
# duration_ms 263.14343
```

## 6. Failures and fixes

Automated test failures: **None**. First Phase 4 run: 108 passed, 0 failed, duration 267.78661 ms. Final run: 108 passed, 0 failed, duration 263.14343 ms. No in-phase patch bump required. Direct GitHub DNS access failed (pre-existing environment restriction); used authorized isolated copy and connector verification. The Phase 2 branch pointer issue was detected and deliberately left unchanged. Windows and actual browser checks remain unverified. No remote changes made.

## 7. Changes by file

All commit references are from the isolated copy only.

| File | Created/Modified | What and why | Commit hash |
|---|---|---|---|
| `CHANGELOG.md` | Modified | Record R2 additions and version 0.4.0. | 41e04de |
| `README.md` | Modified | Document conflict presentation and touching endpoints. | 41e04de |
| `css/style.css` | Modified | Make the textual overlap flag visible on its own line. | 41e04de |
| `dist/app.bundle.js` | Modified | Rebuild the classic no-server bundle. | 41e04de |
| `js/app.js` | Modified | Run overlap analysis after validation and schedule construction on startup and upload. | 41e04de |
| `js/overlap.js` | Created | Pure same-staff conflict detection, all pairs and cross-date handling. | 41e04de |
| `js/ui.js` | Modified | Render all conflicting IDs on both visits with textContent. | 41e04de |
| `js/version.js` | Modified | Set APP_VERSION to 0.4.0. | 41e04de |
| `package.json` | Modified | Set package version to 0.4.0. | 41e04de |
| `reports/phase-4-report.md` | Created | This 13-section report; baseline/final raw TAP embedded. | Final documentation commit (see external Git evidence) |
| `reports/phase-4-test-output.txt` | Created | Complete final raw TAP output, unabridged. | Final documentation commit (see external Git evidence) |
| `scripts/build.js` | Modified | Include the new overlap module before UI and app. | 41e04de |
| `tests/app.test.js` | Modified | Extend existing integration assertions to verify overlap recalculation and removal. | 18176d2 |
| `tests/build.test.js` | Modified | Extend VM startup test with overlap labels and 0.4.0. | 18176d2 |
| `tests/overlap.test.js` | Created | Fourteen pure overlap regression and boundary tests. | 18176d2 |
| `tests/ui.test.js` | Modified | Pass overlap map to direct render tests and check flags plus validation. | 18176d2 |
| `tests/version.test.js` | Modified | Require 0.4.0, package/module/bundle agreement. | 18176d2 |

Actual `git diff --stat v0.3.0 HEAD` before report commit (implementation and tests):

```text
 CHANGELOG.md          |  7 +++++
 README.md             |  3 ++-
 css/style.css         |  1 +
 dist/app.bundle.js    | 42 +++++++++++++++++++++++++++---
 js/app.js             |  4 ++-
 js/overlap.js         | 27 ++++++++++++++++++++
 js/ui.js              |  7 ++++-
 js/version.js         |  2 +-
 package.json          |  2 +-
 scripts/build.js      |  2 +-
 tests/app.test.js     |  5 ++++
 tests/build.test.js   |  4 ++-
 tests/overlap.test.js | 71 +++++++++++++++++++++++++++++++++++++++++++++++++++
 tests/ui.test.js      |  9 +++++--
 tests/version.test.js |  2 +-
 15 files changed, 175 insertions(+), 13 deletions(-)
```

Final full diff including report and TAP is recorded below from the final working tree (`git diff --stat v0.3.0` with intent-to-add reports), then independently captured in the external Git evidence after the final commit.

```text
 CHANGELOG.md                    |    7 +
 README.md                       |    3 +-
 css/style.css                   |    1 +
 dist/app.bundle.js              |   42 +-
 js/app.js                       |    4 +-
 js/overlap.js                   |   27 +
 js/ui.js                        |    7 +-
 js/version.js                   |    2 +-
 package.json                    |    2 +-
 reports/phase-4-report.md       | 1843 +++++++++++++++++++++++++++++++++++++++
 reports/phase-4-test-output.txt |  658 ++++++++++++++
 scripts/build.js                |    2 +-
 tests/app.test.js               |    5 +
 tests/build.test.js             |    4 +-
 tests/overlap.test.js           |   71 ++
 tests/ui.test.js                |    9 +-
 tests/version.test.js           |    2 +-
 17 files changed, 2676 insertions(+), 13 deletions(-)
```

Complete changed code is included in the separate `phase-4-full-source.md` and root-relative ZIP. The generated bundle is included in full in the ZIP; its first/last 10 lines and hash are in the source Markdown. No files were deleted. No old reports were modified.

## 8. Files

Final repo tree (root-relative paths; [NEW] / [MODIFIED]):

```text
.gitignore
CHANGELOG.md [MODIFIED]
README.md [MODIFIED]
css/style.css [MODIFIED]
data/visits.json
dist/app.bundle.js [MODIFIED]
index.html
js/app.js [MODIFIED]
js/loader.js
js/overlap.js [NEW]
js/scheduler.js
js/statusStore.js
js/summary.js
js/ui.js [MODIFIED]
js/validator.js
js/version.js [MODIFIED]
package.json [MODIFIED]
reports/phase-1-report.md
reports/phase-2-report.md
reports/phase-3-report.md
reports/phase-3-test-output.txt
reports/phase-4-report.md [NEW]
reports/phase-4-test-output.txt [NEW]
scripts/build.js [MODIFIED]
test-support/dom.js
tests/app.test.js [MODIFIED]
tests/build.test.js [MODIFIED]
tests/loader.test.js
tests/overlap.test.js [NEW]
tests/scheduler.test.js
tests/smoke.test.js
tests/statusStore.test.js
tests/summary.test.js
tests/ui.test.js [MODIFIED]
tests/validator.test.js
tests/version.test.js [MODIFIED]
```

Total 36 expected project files; 17 changed/new files in delivery (4 new, 13 modified), 11 automated test files. ZIP excludes `.git`, `node_modules` and old reports. Two standalone business-logic stub modules (`statusStore.js`, `summary.js`) unchanged.

## 9. Manual verification and PowerShell publication

All actual browser checks below: **NOT VERIFIED**. Automated VM/fake-DOM tests passed; they do not establish real file:// or File API behavior.

1. Double-click `index.html` in the repo, no server; confirm URL starts `file:///`, source embedded sample, 8 visits, 7 valid, 1 invalid, v0.4.0.
2. Confirm Ali, Mei Ling, Ravi in that order, date headings and chronological IDs 1/2/3, 4/5/6, 8; Ravi invalid 7 visible with error. Ali 1 and 2 have reciprocal overlap labels; no R2 flags on 3–8. Mei Ling's touching visits are not flagged.
3. Upload this JSON saved outside the repo; actual file picker, grouping and rendering NOT VERIFIED:

```json
[
  {"id": 10, "staff": "Ali", "client": "Long", "city": "Ipoh", "start": "2026-12-08 09:00", "end": "2026-12-08 13:00"},
  {"id": 12, "staff": "Ali", "client": "Nested B", "city": "Ipoh", "start": "2026-12-08 11:00", "end": "2026-12-08 12:00"},
  {"id": 11, "staff": " Ali ", "client": "Nested A", "city": "Ipoh", "start": "2026-12-08 10:00", "end": "2026-12-08 11:00"},
  {"id": 13, "staff": "Bob", "client": "Separate", "city": "Ipoh", "start": "2026-12-08 09:00", "end": "2026-12-08 13:00"},
  {"id": 14, "staff": "Ali", "client": "Touches", "city": "Ipoh", "start": "2026-12-08 13:00", "end": "2026-12-08 14:00"},
  {"id": 15, "staff": "Ali", "client": "Invalid", "city": "Ipoh", "start": "2026-12-08 10:00", "end": "2026-12-08 09:00"}
]
```

Expected: 6 total, 5 valid, 1 invalid. Ali valid visits ordered 10, 11, 12, 14. ID 10 shows conflicts 11 and 12; IDs 11 and 12 show 10 only; ID 14 and Bob ID 13 unflagged. ID 15 remains invalid. Prior flags disappear on new upload.
4. Upload duplicate IDs, a missing staff and invalid dates; both duplicates invalid, unassigned invalid record visible, no R2 flags for invalid records. Check original Phase 2 missing-field/chronology messages. Upload empty array, then malformed JSON, then valid data; check No visits, counts, error and recovery. Upload HTML-like staff/client values; they should appear literally, not HTML. Check 1 visit/N visits, source line, correct footer, no runtime errors. All NOT VERIFIED in browser.
5. Cross-midnight: an Ali visit from Dec 8 23:00 to Dec 9 00:30 overlaps another from Dec 9 00:00 to 01:00; both date sections show reciprocal IDs. Change first end to 00:00 and re-upload; neither flagged. NOT VERIFIED in browser.

### Windows PowerShell commands (run in this order)

A. Confirm root and clean working tree:

```powershell
Set-Location "C:\Users\ytche\AndroidStudioProjects\Jeto-Solvex-Assesment"
git rev-parse --show-toplevel
git status
git branch --show-current
```

Expected root `C:/Users/ytche/AndroidStudioProjects/Jeto-Solvex-Assesment`; `nothing to commit, working tree clean`. Stop if uncommitted changes exist.

B. Fetch latest Phase 3 baseline:

```powershell
git fetch origin
git checkout phase-3-schedule
git pull --ff-only origin phase-3-schedule
git rev-parse HEAD
Get-Content package.json
```

Expected branch `phase-3-schedule`, already up to date or fast-forward, commit `ed39d3d055c298d343b63d6305ad043e72308c67`, version 0.3.0. Stop if baseline differs; do not overwrite local work.

C. Create new branch:

```powershell
git checkout -b phase-4-overlap
```

Expected `Switched to a new branch 'phase-4-overlap'`. If branch exists, inspect rather than force-reset.

D. Extract the ZIP over repo root (download it to Downloads first):

```powershell
$zip = Join-Path $HOME 'Downloads\phase-4-changed-files.zip'
Expand-Archive -LiteralPath $zip -DestinationPath (Get-Location).Path -Force
Get-Content package.json
Test-Path .\js\overlap.js
Test-Path .\reports\phase-4-report.md
Test-Path .\reports\phase-4-test-output.txt
Test-Path .\phase-4-changed-files
git status --short
```

Expected version 0.4.0, True/True/True/False; 13 modified and four new files, with no nested folder.

E. Build/test and verify:

```powershell
npm run build
node --test
git hash-object dist/app.bundle.js
(Get-Item .\dist\app.bundle.js).Length
```

Expected 12831 bytes, 108 tests, 108 pass, 0 fail, 0 skipped, hash `8d0b12a95babdbd81a8826836b92ebe3eb67b20f`. Stop on failure or mismatch; check line endings (`git ls-files --eol`) before changing anything.

F. Small commits; build before each. Review staged paths, don't commit secrets.

```powershell
git status
npm run build
git add CHANGELOG.md README.md css/style.css dist/app.bundle.js js/app.js js/overlap.js js/ui.js js/version.js package.json scripts/build.js
git commit -m "Implement same-staff overlap detection and flags"
npm run build
git add tests/app.test.js tests/build.test.js tests/overlap.test.js tests/ui.test.js tests/version.test.js
git commit -m "Test overlap boundaries, nested intervals and offline rendering"
npm run build
git status
git add -A
git diff --cached --name-only
```

Expected two commits and only `reports/phase-4-report.md` and `reports/phase-4-test-output.txt` staged at the last step. If anything unexpected is staged, stop and review.

```powershell
git commit -m "Document Phase 4 and preserve full test output"
git status
git log --oneline -3
git show HEAD:package.json
git ls-tree --name-only HEAD reports/
```

Expected three new commits, clean tree, version 0.4.0, both Phase 4 reports included. User-side hashes will differ from isolated hashes.

G. Annotated tag only after all files committed:

```powershell
git tag -a v0.4.0 -m "Phase 4 overlap 0.4.0"
git cat-file -t v0.4.0
git tag -n
```

Expected type `tag` and annotation `Phase 4 overlap 0.4.0`. Do not replace existing tags without inspection.

H. Push branch and tag:

```powershell
git push -u origin phase-4-overlap
git push origin v0.4.0
```

Expected new branch and new tag. No merge.

I. Verify origin and tag contents:

```powershell
git ls-remote --heads --tags origin
git show v0.4.0:package.json
git rev-parse HEAD
git rev-parse 'v0.4.0^{}'
git ls-tree --name-only v0.4.0 reports/
```

Expected `refs/heads/phase-4-overlap` and peeled `refs/tags/v0.4.0^{}` point to the same final commit. The annotated tag object itself has a different hash. Tagged package version 0.4.0 and both Phase 4 reports.

J. Check final bundle and repository state:

```powershell
$expected = '8d0b12a95babdbd81a8826836b92ebe3eb67b20f'
$actual = git hash-object dist/app.bundle.js
if ($actual -eq $expected) { Write-Output 'PASS: Bundle hash matches' } else { Write-Output 'FAIL: Bundle hash differs' }
(Get-Item .\dist\app.bundle.js).Length
git rev-parse --show-toplevel
git status
git branch --show-current
git log --oneline
git tag -n
git diff --stat v0.3.0 HEAD
```

Expected PASS, 12831, clean tree, `phase-4-overlap`, 17 new/modified files. Paste output back for independent connector verification. Do not reset Phase 2 or move earlier tags.

## 10. Assumptions and deviations

- Assessment R2 states only "Flag overlapping visits for the same staff member." Decisions made without further explicit guidance: treat intervals as half-open `[start,end)`, flag both visits, include every partner ID, sort partner IDs ascending, preserve validity counts rather than classify scheduling conflicts as invalid data. Show text and color, no extra total flagged count (R5 summary is later).
- Use validated and sorted schedules produced by existing R1/R4. Duplicate IDs are invalid and excluded. Staff matching uses trimmed, case-sensitive names from R1. No date boundary partition in overlap analysis, so cross-midnight overlaps work. City irrelevant for R2.
- Algorithm: for each staff, flatten ordered days. For each visit A, scan later visits B until `B.startTs >= A.endTs`; flag if `A.startTs < B.endTs`. Equivalent to `A.start < B.end && B.start < A.end`. Both positive-duration timestamps are valid. Pair scan worst case O(n²) per staff; O(k) storage for k directed conflict references, plus sorting partner lists. No input mutation. No DOM in overlap module.
- Map keyed by visit ID; valid IDs are unique because R4 rejects duplicates. Only flagged IDs present; lists fresh each call. No transitive overlap inference. Separate flags and validation errors.
- No old tests removed. Extended `app.test.js` integration test (initial flags, upload clearing, new conflict pair, touching endpoints); `ui.test.js` renderer fixture now supplies overlap map, version and sample flag assertions; `build.test.js` offline VM test now checks overlap flags and version; `version.test.js` requires 0.4.0. Original 94 tests retained in final count plus 14 new tests.
- Authorized isolated working copy; direct clone/fetch/push unavailable due to DNS. Actual baseline file hashes matched previously verified remote immutable commit; no reconstruction. Local tags and commits are not user repo commits. Full changed source supplied separately. Previous reports preserved, including their original NOT PUSHED status. Report's own final commit ID and clean status are external evidence to avoid self-reference.
- No runtime dependencies, no server, no overlap-related change to R1 scheduler or R4 validator.

## 11. Known limitations

Real browser startup/rendering/JSON upload and Windows Git state remain NOT VERIFIED. User publication remains NOT PUSHED / NOT VERIFIED ON ORIGIN. Existing custom bundler remains project-specific; rebuild after source changes; platform line endings can affect byte hashes. Overlap detection is quadratic in worst case and partner-list sorting adds work; suitable for small visit lists. The function assumes R1 validated/sorted schedule input rather than accepting arbitrary raw records. Future features (R3 travel gap, R5 Done/Late, persistence, daily summaries, staff filter, flagged-only filter) are deliberately not implemented. Earlier Phase 2 branch advanced unexpectedly; no correction made.

## 12. Next step — Phase 5 (R3 Travel Gap, target 0.5.0)

Not started. Base latest `phase-4-overlap`, new branch `phase-5-travel-gap`, target tag `v0.5.0`. Verify publication, compare source, run all 108 baseline tests and unchanged build first. Implement pure travel-gap analysis for consecutive valid same-staff visits across different cities with less than 60 minutes between end/start, clarify negative gap and city-normalization policy explicitly. Keep overlap and travel flags separate. Integrate startup/upload, UI labels, preserve invalid handling and counts; add tests and update build, version, changelog, README; rebuild, test, report and package. Likely files: `js/travelGap.js`, `js/app.js`, `js/ui.js`, `css/style.css`, `scripts/build.js`, new `tests/travelGap.test.js`, existing integration/UI/build/version tests, package/version/changelog/README, bundle and new report/TAP. Tests: 59/60/61-minute boundaries, same/different cities, same/different staff, invalid exclusions, chronological adjacency, cross-midnight, negative gaps and overlaps policy, simultaneous flags, no mutation, upload recalculation and offline rendering. Risks: conflating invalid/overlap/travel flags, comparing non-adjacent visits incorrectly, city matching and boundary ambiguities, duplicate flags, stale bundle. Mitigate with documented rules and targeted tests. R5 status and summary remain later.

## 13. Checklist

- [x] Phase 3 branch/tag verified on GitHub, baseline hashes matched.
- [x] Phase 3 baseline build unchanged and 94/94 tests pass.
- [x] R2 only; pure all-pairs same-staff overlap detection, nested/non-adjacent/cross-midnight and boundary rules tested.
- [x] Invalid visits excluded; validation errors and counts preserved; no mutation.
- [x] Symmetric readable overlap flags and upload recalculation.
- [x] First and final 108/108 tests pass; zero failed/skipped.
- [x] Bundle rebuilt, size/hash recorded, classic no-fetch VM verified.
- [x] Version package/module/bundle consistent at 0.4.0.
- [x] All changed files listed; full source Markdown and raw TAP prepared.
- [x] Manual checks and Windows commands documented.
- [x] Previous reports preserved; no later-phase logic or merge.
- [ ] Actual file:// browser startup, rendering and upload verified — NOT VERIFIED.
- [ ] User's Windows working tree clean and local tests verified — NOT VERIFIED.
- [ ] Phase 4 branch/tag pushed and tag target verified on origin — NOT PUSHED / NOT VERIFIED ON ORIGIN.
- Local final commit/tag and clean status: see external actual `phase4-git-output.txt` captured after this report is committed.

STOP — wait for `continue` before Phase 5.
