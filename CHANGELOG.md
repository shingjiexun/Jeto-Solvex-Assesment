# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-03

### Changed
- Final Part A documentation, requirement traceability and release version.
- Retained the offline architecture and all scheduling features.

## [0.7.0] - 2026-12-03

### Added
- Staff and flagged-only schedule filters, reset control and visible-record count.
- Filter regression and offline interaction tests.

### Changed
- Responsive layout, explicit full-dataset summary labels and keyboard focus indicators.

## [0.6.0] - 2026-12-03

### Added
- Dataset-scoped Pending, Done and Late controls for valid visits.
- Daily summaries with total, done, late and distinct flagged record counts, including unknown dates.
- Status and summary regression tests.

## [0.5.0] - 2026-12-03

### Added
- Travel-gap detection for consecutive valid visits in different cities with less than 60 minutes between them.
- Reciprocal travel-gap warnings with direction, available minutes or overlap, and required minimum.
- Boundary, staff isolation, invalid-record, cross-date, upload and offline rendering tests.

## [0.4.0] - 2026-12-03

### Added
- Same-staff overlap detection across all valid visits, including cross-midnight conflicts.
- Readable overlap flags with conflicting visit IDs; touching endpoints are allowed.
- Overlap unit, upload integration and offline rendering coverage.

## [0.3.0] - 2026-12-03

### Added
- Staff schedules grouped by UTC start date with deterministic ordering.
- Staff-specific invalid records and a final unassigned section.
- Schedule, formatting and offline rendering tests.

### Changed
- Replaced the flat visit table with staff schedules while preserving validation counts.

## [0.2.0] - 2026-12-02

### Added
- Pure record validation, duplicate ID checks, and readable validation errors.
- Original-order visit table and valid/invalid counts.
- Deterministic classic-script build for offline use and build tests.

### Changed
- Default startup uses embedded data without fetching.
- Single-visit wording and direct-open instructions.

## [0.1.0] - 2026-12-02

### Added
- Vanilla HTML, CSS and ES module application shell.
- Sample visits, strict UTC date parsing and visit normalization.
- JSON fetch, embedded fallback and file upload.
- Source, raw visit count, error and version display.
- Node.js tests and placeholders for later phases.
