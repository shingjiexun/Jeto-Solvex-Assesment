// Dataset-scoped status state; invalid and unknown IDs cannot be updated.
export const VISIT_STATUSES = Object.freeze(['Pending', 'Done', 'Late']);

export function createStatusStore(visits) {
  const statuses = new Map(visits.filter(visit => visit.valid).map(visit => [visit.id, 'Pending']));
  return {
    get(id) { return statuses.get(id); },
    set(id, status) {
      if (!statuses.has(id) || !VISIT_STATUSES.includes(status)) return false;
      statuses.set(id, status);
      return true;
    }
  };
}
