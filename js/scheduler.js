// Pure schedule construction for validated visits. Dates use the parser's UTC clock.
export function compareVisits(a, b) {
  return a.startTs - b.startTs || a.endTs - b.endTs || a.id - b.id;
}

export function sortByStart(visits) {
  return [...visits].sort(compareVisits);
}

export function groupByStaff(visits) {
  const groups = new Map();
  const unassigned = [];
  for (const visit of visits) {
    const name = typeof visit.staff === 'string' ? visit.staff.trim() : '';
    if (!name) { unassigned.push(visit); continue; }
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(visit);
  }
  return { groups, unassigned };
}

// Compare Unicode code points, including supplementary characters.
function compareStaffNames(a, b) {
  const left = Array.from(a, char => char.codePointAt(0));
  const right = Array.from(b, char => char.codePointAt(0));
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return left.length - right.length;
}

export function formatDate(timestamp) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

export function formatTime(timestamp) {
  return new Date(timestamp).toISOString().slice(11, 16);
}

export function formatVisitTime(visit) {
  const endDate = formatDate(visit.endTs);
  const end = formatDate(visit.startTs) === endDate ? '' : `${endDate} `;
  return `${formatTime(visit.startTs)} – ${end}${formatTime(visit.endTs)}`;
}

export function buildSchedules(validatedVisits) {
  const { groups, unassigned } = groupByStaff(validatedVisits);
  const staff = [...groups.keys()].sort(compareStaffNames).map(name => {
    const visits = groups.get(name);
    const days = [];
    for (const visit of sortByStart(visits.filter(visit => visit.valid))) {
      const date = formatDate(visit.startTs);
      if (days.at(-1)?.date !== date) days.push({ date, visits: [] });
      days.at(-1).visits.push(visit);
    }
    return { name, days, invalid: visits.filter(visit => !visit.valid) };
  });
  return { staff, unassigned };
}
