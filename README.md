# Jeto-Solvex-Assesment
Software Engineer Hiring Assessment

## Field Visit Planner — Phase 7

Open `index.html` directly. No server or installation is required to use the committed bundle.
The embedded sample is loaded automatically. Upload JSON to validate and schedule another dataset.
Valid visits are grouped by staff and start date, sorted by start time. Invalid records remain visible with errors.
Overlapping valid visits for the same staff member are flagged with all conflicting visit IDs. Touching endpoints are not overlaps.
Consecutive valid visits for the same staff member in different cities are both flagged when the gap is less than 60 minutes. City comparison ignores surrounding whitespace and letter case; negative gaps may trigger both overlap and travel warnings. Exactly 60 minutes is allowed.
Set each valid visit to Pending, Done or Late. Daily totals combine all staff by UTC start date; flagged counts include invalid records and distinct visits with either conflict. Invalid records without a usable start date appear in an Unknown date row. Status is in memory and resets on upload or reload.
Use Staff and Flagged only to narrow the schedule; filters combine, include invalid records when applicable, and reset on upload. The visible-record count reflects filters; daily summaries and validation totals always cover the full dataset. Changing filters preserves visit status.
After editing `js/`, run `npm run build`. Run `npm test` for tests (Node.js 18+; no packages required).
Full assessment documentation will be added in Phase 8.
