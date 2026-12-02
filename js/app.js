import { loadVisits, parseVisitsJson } from './loader.js';
import { validateVisits } from './validator.js';
import { buildSchedules } from './scheduler.js';
import { detectOverlaps } from './overlap.js';
import { detectTravelGaps } from './travelGap.js';
import { renderResult, renderVersion } from './ui.js';

function renderValidated(result) {
  if (!result.ok) { renderResult(result); return; }
  const visits = validateVisits(result.visits);
  const schedules = buildSchedules(visits);
  renderResult({ ...result, visits, schedules, overlaps: detectOverlaps(schedules), travelGaps: detectTravelGaps(schedules) });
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
