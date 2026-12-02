import test from 'node:test';
import assert from 'node:assert/strict';
import { initialize } from '../js/app.js';
test('initialization and upload share the parsing path', async () => {
  let change;
  const upload = { disabled: true, files: [], addEventListener: (name, cb) => { assert.equal(name, 'change'); change = cb; } };
  const elements = { upload, source: {}, count: {}, error: {}, version: {} };
  const originalFetch = globalThis.fetch;
  globalThis.document = { getElementById: id => elements[id] };
  globalThis.fetch = async () => ({ ok: true, text: async () => '[]' });
  try {
    await initialize();
    assert.equal(upload.disabled, false);
    assert.equal(elements.count.textContent, '0 visits');
    upload.files = [{ text: async () => '[{}]' }];
    await change();
    assert.equal(elements.count.textContent, '1 visits');
    assert.equal(elements.source.textContent, 'Source: uploaded');
    upload.files = [{ text: async () => '{' }];
    await change();
    assert.equal(elements.error.textContent, 'Malformed JSON');
  } finally { globalThis.fetch = originalFetch; delete globalThis.document; }
});
