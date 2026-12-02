const REQUIRED_FIELDS = ['id', 'staff', 'client', 'city', 'start', 'end'];
function validId(id) { return Number.isInteger(id) && id > 0; }

export function validateVisit(visit) {
  const errors = [];
  const add = (field, code, message) => errors.push({ field, code, message });
  const raw = visit.raw;
  if (!raw || typeof raw !== 'object' || ![Object.prototype, null].includes(Object.getPrototypeOf(raw))) {
    add('record', 'INVALID_RECORD', 'Record must be a plain object');
    return { ...visit, valid: false, errors };
  }
  for (const field of REQUIRED_FIELDS) {
    const value = visit[field];
    if (!Object.hasOwn(raw, field) || value == null) add(field, 'MISSING_FIELD', `${field} is required`);
    else if (field === 'id') {
      if (!validId(value)) add(field, 'WRONG_TYPE', 'id must be a positive integer');
    } else if (typeof value !== 'string') add(field, 'WRONG_TYPE', `${field} must be a string`);
    else if (!value.trim()) add(field, 'EMPTY_FIELD', `${field} must not be empty`);
    else if (field === 'start' || field === 'end') {
      const issue = visit.issues.find(item => item.startsWith(`${field}:`));
      if (issue) add(field, 'INVALID_DATE', issue);
    }
  }
  if (visit.startTs !== null && visit.endTs !== null && visit.endTs <= visit.startTs) {
    add('end', 'END_NOT_AFTER_START', 'end must be strictly after start');
  }
  return { ...visit, valid: errors.length === 0, errors };
}

export function validateVisits(visits) {
  const counts = new Map();
  for (const visit of visits) {
    if (validId(visit.id)) counts.set(visit.id, (counts.get(visit.id) ?? 0) + 1);
  }
  return visits.map(visit => {
    const result = validateVisit(visit);
    if (counts.get(visit.id) > 1) {
      return { ...result, valid: false, errors: [...result.errors, {
        field: 'id', code: 'DUPLICATE_ID', message: `Duplicate id: ${visit.id}`
      }] };
    }
    return result;
  });
}
