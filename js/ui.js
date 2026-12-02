import { APP_VERSION } from './version.js';

export function renderVersion() {
  document.getElementById('version').textContent = `v${APP_VERSION}`;
}

export function renderResult(result) {
  document.getElementById('source').textContent = `Source: ${result.source}`;
  document.getElementById('count').textContent = result.ok ? `${result.visits.length} visits` : '0 visits';
  document.getElementById('error').textContent = result.ok ? '' : result.error;
}
