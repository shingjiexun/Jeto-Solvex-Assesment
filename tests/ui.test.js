import test from 'node:test';
import assert from 'node:assert/strict';
import { renderResult, renderVersion } from '../js/ui.js';
import { fakeDom } from '../test-support/dom.js';
import { loadVisits, normalizeVisit } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';
import { buildSchedules } from '../js/scheduler.js';
import { detectOverlaps } from '../js/overlap.js';
import { detectTravelGaps } from '../js/travelGap.js';
const texts = node => [node.textContent, ...node.children.flatMap(texts)];
function renderValidated(result) {
  const visits = validateVisits(result.visits);
  const schedules = buildSchedules(visits);
  renderResult({ ...result, visits, schedules, overlaps: detectOverlaps(schedules), travelGaps: detectTravelGaps(schedules) });
}
test('renders sample staff schedules, dates, IDs and invalid error', async () => {
  const { elements, document } = fakeDom(); globalThis.document = document;
  try {
    renderVersion(); renderValidated(await loadVisits());
    assert.equal(elements.version.textContent, 'v0.6.0');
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
    const warning = 'Travel gap — visits 2 → 3: Ipoh → Kampar; 30 min available; 60 min required';
    assert.deepEqual(texts(sections[0]).filter(t=>t.startsWith('Travel gap —')), [warning, warning]);
    assert.ok(!texts(sections[1]).some(t=>t.startsWith('Travel gap —')));
    assert.ok(!texts(sections[2]).some(t=>t.startsWith('Travel gap —')));
    const entries = sections[0].children[2].children;
    assert.ok(texts(entries[1]).some(t=>t.startsWith('Overlap —')));
    assert.ok(texts(entries[1]).includes(warning));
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

test('travel warnings use literal city text and distinguish overlap from available time', () => {
  const { elements, document } = fakeDom(); globalThis.document = document;
  try {
    const a = {id:1,staff:'Ali',client:'A',city:'<b>x</b>',start:'2026-12-08 09:00',end:'2026-12-08 10:00'};
    const b = {...a,id:2,city:'Ipoh',start:'2026-12-08 09:30',end:'2026-12-08 10:30'};
    renderValidated({ok:true,source:'uploaded',visits:[a,b].map(normalizeVisit)});
    const expected = 'Travel gap — visits 1 → 2: <b>x</b> → Ipoh; 30 min overlap (no travel time); 60 min required';
    assert.deepEqual(texts(elements.visits).filter(t=>t.startsWith('Travel gap —')),[expected,expected]);
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Overlap —')).length,2);
    assert.equal(elements['validation-count'].textContent,'2 valid, 0 invalid');
  } finally { delete globalThis.document; }
});

test('daily summary table has labelled columns, sorted dates and a final unknown-date row', () => {
  const {elements,document} = fakeDom(); globalThis.document=document;
  try {
    const raw = {id:1,staff:'<b>x</b>',client:'<script>x</script>',city:'Ipoh',start:'2026-12-08 09:00',end:'2026-12-08 10:00'};
    renderValidated({ok:true,source:'uploaded',visits:[{...raw,id:2,start:'2026-12-09 09:00',end:'2026-12-09 10:00'},raw,null,{...raw,id:3,end:'invalid'}].map(normalizeVisit)});
    const table = elements['daily-summary'].children[1];
    assert.equal(table.tag,'table');
    assert.deepEqual(table.children[1].children[0].children.map(c=>c.textContent),['Date','Total','Done','Late','Flagged']);
    assert.ok(table.children[1].children[0].children.every(c=>c.scope==='col'));
    assert.deepEqual(table.children[2].children.map(r=>r.children.map(c=>c.textContent)),[['2026-12-08','2','0','0','1'],['2026-12-09','1','0','0','0'],['Unknown date','1','0','0','1']]);
    const descendants = n=>[n,...n.children.flatMap(descendants)];
    const labels = descendants(elements.visits).filter(n=>n.tag==='label');
    assert.deepEqual(labels.map(n=>n.textContent),['Status for visit 1','Status for visit 2']);
    assert.ok(labels.every(n=>n.children[0].tag==='select'&&n.children[0].children.map(o=>o.value).join(',')==='Pending,Done,Late'));
    assert.ok(texts(elements.visits).some(t=>t.includes('<script>x</script>')));
  } finally {delete globalThis.document;}
});
