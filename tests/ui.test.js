import test from 'node:test';
import assert from 'node:assert/strict';
import { renderResult, renderVersion } from '../js/ui.js';
import { fakeDom } from '../test-support/dom.js';
import { loadVisits, normalizeVisit } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';
test('renders source, counts, version, invalid labels and errors as text', async () => {
  const { elements, document } = fakeDom();
  globalThis.document = document;
  try {
    renderVersion();
    assert.equal(elements.version.textContent, 'v0.2.0');
    const sample = await loadVisits();
    renderResult({ ...sample, visits: validateVisits(sample.visits) });
    assert.equal(elements.count.textContent, '8 visits');
    assert.equal(elements.source.textContent, 'Source: embedded sample');
    assert.equal(elements['validation-count'].textContent, '7 valid, 1 invalid');
    assert.match(elements.visits.children[6].children[6].textContent, /Invalid: end must be strictly after start/);
    const visit = normalizeVisit({ staff: '<b>x</b>' });
    for (const count of [1, 2]) {
      renderResult({ ok: true, source: 'uploaded', visits: validateVisits(Array(count).fill(visit)) });
      assert.equal(elements.count.textContent, count === 1 ? '1 visit' : '2 visits');
      assert.equal(elements.visits.children[0].children[1].textContent, '<b>x</b>');
    }
    renderResult({ ok: false, source: 'uploaded', error: '<bad>' });
    assert.equal(elements.error.textContent, '<bad>');
    assert.equal(elements.count.textContent, '0 visits');
    assert.equal(elements.source.textContent, 'Source: uploaded');
  } finally { delete globalThis.document; }
});
