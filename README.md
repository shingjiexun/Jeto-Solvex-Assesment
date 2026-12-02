# Jeto-Solvex-Assesment
Software Engineer Hiring Assessment

## Field Visit Planner — Phase 5

Open `index.html` directly. No server or installation is required to use the committed bundle.
The embedded sample is loaded automatically. Upload JSON to validate and schedule another dataset.
Valid visits are grouped by staff and start date, sorted by start time. Invalid records remain visible with errors.
Overlapping valid visits for the same staff member are flagged with all conflicting visit IDs. Touching endpoints are not overlaps.
Consecutive valid visits for the same staff member in different cities are both flagged when the gap is less than 60 minutes. City comparison ignores surrounding whitespace and letter case; negative gaps may trigger both overlap and travel warnings. Exactly 60 minutes is allowed.
After editing `js/`, run `npm run build`. Run `npm test` for tests (Node.js 18+; no packages required).
Full assessment documentation will be added in Phase 8.
