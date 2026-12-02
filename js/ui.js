import { APP_VERSION } from './version.js';
import { formatVisitTime } from './scheduler.js';
import { TRAVEL_GAP_MINUTES } from './travelGap.js';
import { VISIT_STATUSES } from './statusStore.js';
import { buildDailySummary } from './summary.js';
import { ALL_STAFF, staffFilterOptions, filterSchedules } from './filters.js';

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

// Refresh only the summary on a status change so keyboard focus is preserved.
export function renderDailySummary(result) {
  const root = document.getElementById('daily-summary');
  root.textContent = '';
  if (!result.ok) return;
  appendScheduleText(root, 'h2', 'Daily summary');
  const summary = buildDailySummary(result.visits, result.statuses ?? new Map(), result.overlaps, result.travelGaps);
  if (!summary.days.length && !summary.undated.total) {
    appendScheduleText(root, 'p', 'No daily totals');
    return;
  }
  const table = appendScheduleText(root, 'table', '');
  appendScheduleText(table, 'caption', 'All staff — by visit start date (unfiltered dataset)');
  const head = appendScheduleText(appendScheduleText(table, 'thead', ''), 'tr', '');
  for (const name of ['Date', 'Total', 'Done', 'Late', 'Flagged']) {
    appendScheduleText(head, 'th', name).scope = 'col';
  }
  const body = appendScheduleText(table, 'tbody', '');
  const rows = [...summary.days];
  if (summary.undated.total) rows.push({ date: 'Unknown date', ...summary.undated });
  for (const day of rows) {
    const row = appendScheduleText(body, 'tr', '');
    appendScheduleText(row, 'th', day.date).scope = 'row';
    for (const field of ['total', 'done', 'late', 'flagged']) appendScheduleText(row, 'td', String(day[field]));
  }
}

function renderStatusControl(entry, visit, result) {
  const label = appendScheduleText(entry, 'label', `Status for visit ${visit.id}`);
  label.className = 'visit-status';
  const select = appendScheduleText(label, 'select', '');
  for (const status of VISIT_STATUSES) {
    const option = appendScheduleText(select, 'option', status);
    option.value = status;
  }
  select.value = result.statuses?.get(visit.id) ?? 'Pending';
  select.disabled = !result.onStatusChange;
  select.addEventListener('change', () => {
    if (!result.onStatusChange?.(visit.id, select.value)) select.value = result.statuses?.get(visit.id) ?? 'Pending';
  });
}

export function renderResult(result) {
  const visits = result.ok ? result.visits : [];
  const validCount = visits.filter(visit => visit.valid).length;
  document.getElementById('source').textContent = `Source: ${result.source}`;
  document.getElementById('count').textContent = `${visits.length} ${visits.length === 1 ? 'visit' : 'visits'}`;
  document.getElementById('validation-count').textContent = `${validCount} valid, ${visits.length - validCount} invalid`;
  document.getElementById('error').textContent = result.ok ? '' : result.error;
  renderDailySummary(result);
  renderFilterOptions(result);
  renderSchedules(result);
}

export function renderFilterOptions(result) {
  const select = document.getElementById('staff-filter');
  const flagged = document.getElementById('flagged-only');
  const reset = document.getElementById('reset-filters');
  select.textContent = '';
  for (const item of staffFilterOptions(result.ok ? result.schedules : { staff: [], unassigned: [] })) {
    appendScheduleText(select, 'option', item.label).value = item.value;
  }
  select.value = ALL_STAFF;
  flagged.checked = false;
  select.disabled = flagged.disabled = reset.disabled = !result.ok || !result.visits.length;
}

// Filters affect schedules only; summaries and statuses retain the full dataset.
export function renderSchedules(result, staffValue = ALL_STAFF, flaggedOnly = false) {
  const root = document.getElementById('visits');
  const visible = document.getElementById('visible-count');
  root.textContent = '';
  visible.textContent = '';
  if (!result.ok) return;
  const filtered = filterSchedules(result.schedules, result.overlaps, result.travelGaps, staffValue, flaggedOnly);
  visible.textContent = `Showing ${filtered.visibleCount} of ${result.visits.length} records`;
  if (!result.visits.length) { appendScheduleText(root, 'p', 'No visits'); return; }
  if (!filtered.visibleCount) { appendScheduleText(root, 'p', 'No visits match the selected filters'); return; }
  for (const staff of filtered.staff) {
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
        renderStatusControl(entry, visit, result);
      }
    }
    renderInvalidList(section, staff.invalid, 'Invalid records');
  }
  if (filtered.unassigned.length) {
    const section = appendScheduleText(root, 'section', '');
    appendScheduleText(section, 'h2', 'Unassigned invalid records');
    renderInvalidList(section, filtered.unassigned, 'Invalid records');
  }
}
