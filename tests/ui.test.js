import test from 'node:test';
import assert from 'node:assert/strict';
import { renderResult, renderVersion } from '../js/ui.js';
test('renders source, count, version and errors as text', () => {
  const elements = Object.fromEntries(['source', 'count', 'error', 'version'].map(id => [id, { textContent: '' }]));
  globalThis.document = { getElementById: id => elements[id] };
  try {
    renderVersion();
    assert.equal(elements.version.textContent, 'v0.1.0');
    renderResult({ ok: true, source: 'fetched', visits: Array(8) });
    assert.equal(elements.count.textContent, '8 visits');
    assert.equal(elements.source.textContent, 'Source: fetched');
    renderResult({ ok: false, source: 'uploaded', error: '<bad>' });
    assert.equal(elements.error.textContent, '<bad>');
    assert.equal(elements.count.textContent, '0 visits');
    assert.equal(elements.source.textContent, 'Source: uploaded');
  } finally { delete globalThis.document; }
});
