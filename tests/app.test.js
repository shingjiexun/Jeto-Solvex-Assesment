import test from 'node:test';
import assert from 'node:assert/strict';
import { initialize } from '../js/app.js';
import { fakeDom } from '../test-support/dom.js';
test('initialization and upload share the parsing and validation path', async () => {
  const { elements, document } = fakeDom();
  globalThis.document = document;
  try {
    await initialize();
    assert.equal(elements.upload.disabled, false);
    assert.equal(elements.count.textContent, '8 visits');
    assert.equal(elements['validation-count'].textContent, '7 valid, 1 invalid');
    elements.upload.files = [{ text: async () => '[{}]' }];
    await elements.upload.change();
    assert.equal(elements.count.textContent, '1 visit');
    assert.equal(elements.source.textContent, 'Source: uploaded');
    assert.equal(elements['validation-count'].textContent, '0 valid, 1 invalid');
    assert.match(elements.visits.children[0].children[6].textContent, /Invalid: id is required/);
    const first = { id: 1, staff: 'Ali', client: 'A', city: 'Ipoh', start: '2026-12-08 09:00', end: '2026-12-08 10:00' };
    const second = { ...first }; delete second.city;
    elements.upload.files = [{ text: async () => JSON.stringify([first, second]) }];
    await elements.upload.change();
    assert.equal(elements['validation-count'].textContent, '0 valid, 2 invalid');
    assert.match(elements.visits.children[0].children[6].textContent, /Duplicate id: 1/);
    assert.match(elements.visits.children[1].children[6].textContent, /city is required; Duplicate id: 1/);
    elements.upload.files = [{ text: async () => '{' }];
    await elements.upload.change();
    assert.equal(elements.error.textContent, 'Malformed JSON');
    assert.equal(elements.visits.children.length, 0);
    elements.upload.files = [{ text: async () => '[]' }];
    await elements.upload.change();
    assert.equal(elements.count.textContent, '0 visits');
  } finally { delete globalThis.document; }
});
