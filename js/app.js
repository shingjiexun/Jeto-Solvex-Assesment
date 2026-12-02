import { loadVisits, parseVisitsJson } from './loader.js';
import { validateVisits } from './validator.js';
import { buildSchedules } from './scheduler.js';
import { detectOverlaps } from './overlap.js';
import { detectTravelGaps } from './travelGap.js';
import { createStatusStore } from './statusStore.js';
import { renderResult, renderVersion, renderDailySummary } from './ui.js';

function renderValidated(result) {
  if (!result.ok) { renderResult(result); return; }
  const visits = validateVisits(result.visits);
  const schedules = buildSchedules(visits);
  const statuses = createStatusStore(visits);
  const view = { ...result, visits, schedules, overlaps: detectOverlaps(schedules), travelGaps: detectTravelGaps(schedules), statuses };
  view.onStatusChange = (id, status) => {
    if (!statuses.set(id, status)) return false;
    renderDailySummary(view);
    return true;
  };
  renderResult(view);
}

export async function initialize() {
  renderVersion();
  const upload = document.getElementById('upload');
  renderValidated(await loadVisits());
  upload.disabled = false;
  let requestId = 0;
  upload.addEventListener('change', async () => {
    const file = upload.files[0];
    if (!file) return;
    const current = ++requestId;
    let result;
    try { result = parseVisitsJson(await file.text()); }
    catch { result = { ok: false, error: 'Unable to read file' }; }
    if (current === requestId) renderValidated({ ...result, source: 'uploaded' });
  });
}

if (typeof document !== 'undefined') initialize();
