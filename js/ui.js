import { APP_VERSION } from './version.js';

export function renderVersion() {
  document.getElementById('version').textContent = `v${APP_VERSION}`;
}

function displayValue(value) {
  if (value == null) return '—';
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

export function renderResult(result) {
  const visits = result.ok ? result.visits : [];
  const validCount = visits.filter(visit => visit.valid).length;
  document.getElementById('source').textContent = `Source: ${result.source}`;
  document.getElementById('count').textContent = `${visits.length} ${visits.length === 1 ? 'visit' : 'visits'}`;
  document.getElementById('validation-count').textContent = `${validCount} valid, ${visits.length - validCount} invalid`;
  document.getElementById('error').textContent = result.ok ? '' : result.error;
  const rows = document.getElementById('visits');
  rows.textContent = '';
  for (const visit of visits) {
    const row = document.createElement('tr');
    for (const field of ['id', 'staff', 'client', 'city', 'start', 'end']) {
      const cell = document.createElement('td');
      cell.textContent = displayValue(visit[field]);
      row.appendChild(cell);
    }
    const status = document.createElement('td');
    status.textContent = visit.valid ? 'Valid' : `Invalid: ${visit.errors.map(error => error.message).join('; ')}`;
    row.appendChild(status);
    rows.appendChild(row);
  }
}
