import test from 'node:test';
import assert from 'node:assert/strict';
import { renderResult, renderVersion } from '../js/ui.js';
import { fakeDom } from '../test-support/dom.js';
import { loadVisits, normalizeVisit } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';
import { buildSchedules } from '../js/scheduler.js';
import { detectOverlaps } from '../js/overlap.js';
const texts = node => [node.textContent, ...node.children.flatMap(texts)];
function renderValidated(result) {
  const visits = validateVisits(result.visits);
  const schedules = buildSchedules(visits);
  renderResult({ ...result, visits, schedules, overlaps: detectOverlaps(schedules) });
}
test('renders sample staff schedules, dates, IDs and invalid error', async () => {
  const { elements, document } = fakeDom(); globalThis.document = document;
  try {
    renderVersion(); renderValidated(await loadVisits());
    assert.equal(elements.version.textContent, 'v0.4.0');
    assert.equal(elements.count.textContent, '8 visits');
    assert.equal(elements.source.textContent, 'Source: embedded sample');
    assert.equal(elements['validation-count'].textContent, '7 valid, 1 invalid');
    const sections = elements.visits.children;
    assert.deepEqual(sections.map(s=>s.children[0].textContent), ['Ali','Mei Ling','Ravi']);
    assert.deepEqual(sections.map(s=>texts(s).filter(t=>t.includes(' | ID ')).map(t=>Number(t.match(/ID (\d+)/)[1]))), [[1,2,3],[4,5,6],[8]]);
    assert.ok(texts(sections[0]).includes('2026-12-08'));
    assert.ok(texts(sections[2]).includes('Invalid — ID 7'));
    assert.ok(texts(sections[2]).includes('end must be strictly after start'));
    assert.deepEqual(texts(sections[0]).filter(t=>t.startsWith('Overlap —')), ['Overlap — conflicting visit IDs: 2', 'Overlap — conflicting visit IDs: 1']);
    assert.ok(!texts(sections[1]).some(t=>t.startsWith('Overlap —')));
    assert.ok(!texts(sections[2]).some(t=>t.startsWith('Overlap —')));
  } finally { delete globalThis.document; }
});
test('renders literal HTML-like staff and client text, count grammar, empty and errors', () => {
  const { elements, document } = fakeDom(); globalThis.document = document;
  try {
    const raw = {id:1,staff:'<b>x</b>',client:'<b>x</b>',city:'Ipoh',start:'2026-12-08 09:00',end:'2026-12-08 10:00'};
    for (const count of [1,2]) {
      renderValidated({ok:true,source:'uploaded',visits:Array.from({length:count},(_,i)=>normalizeVisit({...raw,id:i+1}))});
      assert.equal(elements.count.textContent,count===1?'1 visit':'2 visits');
      assert.equal(elements.visits.children[0].children[0].textContent,'<b>x</b>');
      assert.ok(texts(elements.visits).some(t=>t.includes(' | <b>x</b> | Ipoh')));
    }
    renderValidated({ok:true,source:'uploaded',visits:[]});
    assert.ok(texts(elements.visits).includes('No visits'));
    assert.equal(elements.count.textContent,'0 visits');
    assert.equal(elements['validation-count'].textContent,'0 valid, 0 invalid');
    renderResult({ok:false,source:'uploaded',error:'<bad>'});
    assert.equal(elements.error.textContent,'<bad>');
    assert.equal(elements.count.textContent,'0 visits');
    assert.equal(elements.source.textContent,'Source: uploaded');
    assert.equal(elements.visits.children.length,0);
  } finally { delete globalThis.document; }
});
