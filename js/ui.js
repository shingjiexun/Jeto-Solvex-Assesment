import { APP_VERSION } from './version.js';
import { formatVisitTime } from './scheduler.js';
import { TRAVEL_GAP_MINUTES } from './travelGap.js';

export function renderVersion() {
  document.getElementById('version').textContent = `v${APP_VERSION}`;
}

function displayValue(value) {
  if (value == null) return '—';
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

function appendScheduleText(parent, tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.appendChild(node);
  return node;
}

function renderInvalidList(parent, visits, heading) {
  if (!visits.length) return;
  appendScheduleText(parent, 'h3', heading);
  const list = appendScheduleText(parent, 'ul', '');
  for (const visit of visits) {
    const entry = appendScheduleText(list, 'li', '');
    appendScheduleText(entry, 'strong', `Invalid — ID ${displayValue(visit.id)}`);
    appendScheduleText(entry, 'p', ['staff', 'client', 'city', 'start', 'end'].map(field => `${field}: ${displayValue(visit[field])}`).join(' | '));
    if (visit.errors.some(error => error.code === 'INVALID_RECORD')) {
      appendScheduleText(entry, 'p', `Raw: ${displayValue(visit.raw)}`);
    }
    const errors = appendScheduleText(entry, 'ul', '');
    for (const error of visit.errors) appendScheduleText(errors, 'li', error.message);
  }
}

export function renderResult(result) {
  const visits = result.ok ? result.visits : [];
  const validCount = visits.filter(visit => visit.valid).length;
  document.getElementById('source').textContent = `Source: ${result.source}`;
  document.getElementById('count').textContent = `${visits.length} ${visits.length === 1 ? 'visit' : 'visits'}`;
  document.getElementById('validation-count').textContent = `${validCount} valid, ${visits.length - validCount} invalid`;
  document.getElementById('error').textContent = result.ok ? '' : result.error;
  const root = document.getElementById('visits');
  root.textContent = '';
  if (!result.ok) return;
  if (!visits.length) { appendScheduleText(root, 'p', 'No visits'); return; }
  for (const staff of result.schedules.staff) {
    const section = appendScheduleText(root, 'section', '');
    appendScheduleText(section, 'h2', staff.name);
    for (const day of staff.days) {
      appendScheduleText(section, 'h3', day.date);
      const list = appendScheduleText(section, 'ul', '');
      for (const visit of day.visits) {
        const entry = appendScheduleText(list, 'li', `${formatVisitTime(visit)} | ID ${visit.id} | ${visit.client} | ${visit.city}`);
        const conflicts = result.overlaps.get(visit.id);
        if (conflicts) {
          const flag = appendScheduleText(entry, 'strong', `Overlap — conflicting visit IDs: ${conflicts.join(', ')}`);
          flag.className = 'overlap-flag';
        }
        for (const gap of result.travelGaps.get(visit.id) ?? []) {
          const time = gap.gapMinutes < 0
            ? `${-gap.gapMinutes} min overlap (no travel time)`
            : `${gap.gapMinutes} min available`;
          const flag = appendScheduleText(entry, 'strong', `Travel gap — visits ${gap.previousId} → ${gap.nextId}: ${gap.fromCity} → ${gap.toCity}; ${time}; ${TRAVEL_GAP_MINUTES} min required`);
          flag.className = 'travel-gap-flag';
        }
      }
    }
    renderInvalidList(section, staff.invalid, 'Invalid records');
  }
  if (result.schedules.unassigned.length) {
    const section = appendScheduleText(root, 'section', '');
    appendScheduleText(section, 'h2', 'Unassigned invalid records');
    renderInvalidList(section, result.schedules.unassigned, 'Invalid records');
  }
}
