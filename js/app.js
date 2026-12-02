import { loadVisits, parseVisitsJson } from './loader.js';
import { renderResult, renderVersion } from './ui.js';

export async function initialize() {
  renderVersion();
  const upload = document.getElementById('upload');
  renderResult(await loadVisits());
  upload.disabled = false;
  let requestId = 0;
  upload.addEventListener('change', async () => {
    const file = upload.files[0];
    if (!file) return;
    const current = ++requestId;
    let result;
    try { result = parseVisitsJson(await file.text()); }
    catch { result = { ok: false, error: 'Unable to read file' }; }
    if (current === requestId) renderResult({ ...result, source: 'uploaded' });
  });
}

if (typeof document !== 'undefined') initialize();
