// Pure R2 analysis of valid, sorted staff schedules (including cross-date visits).
// The map contains only flagged IDs; each value lists every conflicting ID.
export function detectOverlaps(schedules) {
  const conflicts = new Map();
  const addConflict = (id, otherId) => {
    if (!conflicts.has(id)) conflicts.set(id, []);
    conflicts.get(id).push(otherId);
  };
  for (const staff of schedules.staff) {
    const visits = staff.days.flatMap(day => day.visits);
    for (let i = 0; i < visits.length; i++) {
      const a = visits[i];
      for (let j = i + 1; j < visits.length; j++) {
        const b = visits[j];
        // Sorted starts let us stop when the rest cannot overlap a.
        // Touching endpoints are allowed: intervals are [start, end).
        if (b.startTs >= a.endTs) break;
        if (a.startTs < b.endTs) {
          addConflict(a.id, b.id);
          addConflict(b.id, a.id);
        }
      }
    }
  }
  for (const ids of conflicts.values()) ids.sort((a, b) => a - b);
  return conflicts;
}
