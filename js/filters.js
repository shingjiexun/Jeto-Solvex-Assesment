// Presentation-only filters: preserve original schedules and conflict maps.
export const ALL_STAFF = 'all';
export const UNASSIGNED_STAFF = 'unassigned';
export function staffFilterValue(name) { return `staff:${name}`; }

export function staffFilterOptions(schedules) {
  return [
    { value: ALL_STAFF, label: 'All staff' },
    ...schedules.staff.map(({ name }) => ({ value: staffFilterValue(name), label: name })),
    ...(schedules.unassigned.length ? [{ value: UNASSIGNED_STAFF, label: 'Unassigned invalid records' }] : [])
  ];
}

export function filterSchedules(schedules, overlaps, travelGaps, staffValue = ALL_STAFF, flaggedOnly = false) {
  const includeVisit = visit => !flaggedOnly || !visit.valid || overlaps.has(visit.id) || travelGaps.has(visit.id);
  const staff = schedules.staff
    .filter(group => staffValue === ALL_STAFF || staffValue === staffFilterValue(group.name))
    .map(group => ({
      name: group.name,
      days: group.days.map(day => ({ date: day.date, visits: day.visits.filter(includeVisit) })).filter(day => day.visits.length),
      invalid: group.invalid.filter(includeVisit)
    }))
    .filter(group => group.days.length || group.invalid.length);
  const unassigned = staffValue === ALL_STAFF || staffValue === UNASSIGNED_STAFF ? schedules.unassigned.filter(includeVisit) : [];
  const visibleCount = staff.reduce((count, group) => count + group.invalid.length + group.days.reduce((sum, day) => sum + day.visits.length, 0), unassigned.length);
  return { staff, unassigned, visibleCount };
}
