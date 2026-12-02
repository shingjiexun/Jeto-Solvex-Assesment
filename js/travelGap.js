// Pure R3 analysis of consecutive valid visits in each sorted staff schedule.
export const TRAVEL_GAP_MINUTES = 60;

export function detectTravelGaps(schedules) {
  const conflicts = new Map();
  const addGap = (id, gap) => {
    if (!conflicts.has(id)) conflicts.set(id, []);
    conflicts.get(id).push(gap);
  };

  for (const staff of schedules.staff) {
    const visits = staff.days.flatMap(day => day.visits);
    for (let i = 1; i < visits.length; i++) {
      const previous = visits[i - 1];
      const next = visits[i];
      if (previous.city.trim().toLowerCase() === next.city.trim().toLowerCase()) continue;
      const gapMinutes = (next.startTs - previous.endTs) / 60000;
      if (gapMinutes >= TRAVEL_GAP_MINUTES) continue;

      // Negative gaps also indicate insufficient travel time; R2 stays independent.
      const gap = {
        previousId: previous.id, nextId: next.id,
        fromCity: previous.city.trim(), toCity: next.city.trim(), gapMinutes
      };
      addGap(previous.id, gap);
      addGap(next.id, gap);
    }
  }
  return conflicts;
}
