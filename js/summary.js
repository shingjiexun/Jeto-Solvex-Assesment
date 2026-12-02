import { formatDate } from './scheduler.js';

// Aggregate records once, including invalid records; never deduplicate by ID.
export function buildDailySummary(visits, statuses, overlaps, travelGaps) {
  const days = new Map();
  const undated = { total: 0, done: 0, late: 0, flagged: 0 };
  for (const visit of visits) {
    let bucket = undated;
    if (Number.isFinite(visit.startTs)) {
      const date = formatDate(visit.startTs);
      if (!days.has(date)) days.set(date, { date, total: 0, done: 0, late: 0, flagged: 0 });
      bucket = days.get(date);
    }
    bucket.total++;
    if (visit.valid) {
      const status = statuses.get(visit.id);
      if (status === 'Done') bucket.done++;
      if (status === 'Late') bucket.late++;
    }
    if (!visit.valid || overlaps.has(visit.id) || travelGaps.has(visit.id)) bucket.flagged++;
  }
  return { days: [...days.values()].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0), undated };
}
