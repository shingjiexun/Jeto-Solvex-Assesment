import test from 'node:test';
import assert from 'node:assert/strict';
import { initialize } from '../js/app.js';
import { fakeDom } from '../test-support/dom.js';
const texts = node => [node.textContent,...node.children.flatMap(texts)];
test('initialization and upload share parsing, validation and schedule rebuilding', async () => {
  const { elements, document } = fakeDom(); globalThis.document = document;
  const upload = async text => { elements.upload.files = [{text:async()=>text}]; await elements.upload.change(); };
  const names = () => elements.visits.children.map(s=>s.children[0]?.textContent);
  try {
    await initialize();
    assert.equal(elements.upload.disabled,false);
    assert.equal(elements.count.textContent,'8 visits');
    assert.equal(elements['validation-count'].textContent,'7 valid, 1 invalid');
    assert.deepEqual(names(),['Ali','Mei Ling','Ravi']);
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Overlap —')).length,2);
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Travel gap —')).length,2);
    await upload('[{}]');
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Travel gap —')).length,0);
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Overlap —')).length,0);
    assert.equal(elements.count.textContent,'1 visit');
    assert.equal(elements.source.textContent,'Source: uploaded');
    assert.equal(elements['validation-count'].textContent,'0 valid, 1 invalid');
    assert.deepEqual(names(),['Unassigned invalid records']);
    assert.ok(texts(elements.visits).includes('id is required'));
    const first = {id:1,staff:'New staff',client:'A',city:'Ipoh',start:'2026-12-08 09:00',end:'2026-12-08 10:00'};
    const second = {...first}; delete second.city;
    await upload(JSON.stringify([first,second]));
    assert.equal(elements['validation-count'].textContent,'0 valid, 2 invalid');
    assert.deepEqual(names(),['New staff']);
    assert.equal(texts(elements.visits).filter(t=>t==='Duplicate id: 1').length,2);
    assert.ok(texts(elements.visits).includes('city is required'));
    await upload(JSON.stringify([{...first,id:3,start:'2026-12-08 09:30'}, {...first,id:2}, {...first,id:4,staff:'Another'}]));
    assert.deepEqual(names(),['Another','New staff']);
    assert.deepEqual(texts(elements.visits.children[1]).filter(t=>t.includes(' | ID ')).map(t=>Number(t.match(/ID (\d+)/)[1])),[2,3]);
    assert.deepEqual(texts(elements.visits).filter(t=>t.startsWith('Overlap —')), ['Overlap — conflicting visit IDs: 3', 'Overlap — conflicting visit IDs: 2']);
    await upload(JSON.stringify([{...first,id:5},{...first,id:6,start:'2026-12-08 10:00',end:'2026-12-08 11:00'}]));
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Overlap —')).length,0);
    await upload(JSON.stringify([{...first,id:8,city:'Kampar',start:'2026-12-08 10:59',end:'2026-12-08 12:00'}, {...first,id:7}]));
    const warning = 'Travel gap — visits 7 → 8: Ipoh → Kampar; 59 min available; 60 min required';
    assert.deepEqual(texts(elements.visits).filter(t=>t.startsWith('Travel gap —')),[warning,warning]);
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Overlap —')).length,0);
    await upload(JSON.stringify([{...first,id:7},{...first,id:8,city:'Kampar',start:'2026-12-08 11:00',end:'2026-12-08 12:00'}]));
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Travel gap —')).length,0);
    await upload('{');
    assert.equal(elements.error.textContent,'Malformed JSON');
    assert.equal(elements.visits.children.length,0);
    await upload('[]');
    assert.equal(elements.count.textContent,'0 visits');
    assert.ok(texts(elements.visits).includes('No visits'));
  } finally { delete globalThis.document; }
});

const descendants = node => [node,...node.children.flatMap(descendants)];
const dailyRows = root => descendants(root).filter(n=>n.tag==='tbody').flatMap(n=>n.children.map(r=>r.children.map(c=>c.textContent)));

test('status controls update daily totals, preserve flags and reset on upload or reinitialization', async () => {
  const { elements, document } = fakeDom(); globalThis.document = document;
  const upload = async text => { elements.upload.files = [{text:async()=>text}]; await elements.upload.change(); };
  const controls = () => descendants(elements.visits).filter(n=>n.tag==='select');
  const rows = () => dailyRows(elements['daily-summary']);
  try {
    await initialize();
    assert.equal(controls().length,7);
    assert.ok(controls().every(c=>c.value==='Pending'&&!c.disabled));
    assert.deepEqual(rows(),[['2026-12-08','6','0','0','3'],['2026-12-09','2','0','0','1']]);
    const control = controls()[1];
    const change = status => { control.value=status; control.change(); };
    change('Done'); assert.deepEqual(rows()[0],['2026-12-08','6','1','0','3']);
    change('Late'); assert.deepEqual(rows()[0],['2026-12-08','6','0','1','3']);
    change('unsupported'); assert.equal(control.value,'Late');
    assert.deepEqual(rows()[0],['2026-12-08','6','0','1','3']);
    assert.equal(controls()[1],control,'updating summary must preserve the schedule controls');
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Overlap —')).length,2);
    assert.equal(texts(elements.visits).filter(t=>t.startsWith('Travel gap —')).length,2);
    controls().at(-1).value='Done'; controls().at(-1).change();
    assert.deepEqual(rows()[1],['2026-12-09','2','1','0','1']);
    change('Pending'); assert.deepEqual(rows()[0],['2026-12-08','6','0','0','3']);
    change('Done');
    await upload(JSON.stringify([{id:2,staff:'New',client:'Reused ID',city:'Ipoh',start:'2026-12-10 09:00',end:'2026-12-10 10:00'},null]));
    assert.equal(controls().length,1); assert.equal(controls()[0].value,'Pending');
    assert.deepEqual(rows(),[['2026-12-10','1','0','0','0'],['Unknown date','1','0','0','1']]);
    await upload('{'); assert.deepEqual(rows(),[]); assert.equal(elements['daily-summary'].children.length,0);
    await upload('[]'); assert.ok(texts(elements['daily-summary']).includes('No daily totals'));
    await initialize(); assert.ok(controls().every(c=>c.value==='Pending'));
    assert.deepEqual(rows(),[['2026-12-08','6','0','0','3'],['2026-12-09','2','0','0','1']]);
  } finally { delete globalThis.document; }
});

test('combined filters preserve statuses, global totals and original warnings; reset restores all', async()=>{
 const {elements,document}=fakeDom();globalThis.document=document;
 const staff=elements['staff-filter'],flagged=elements['flagged-only'];
 const names=()=>elements.visits.children.map(s=>s.children[0]?.textContent);
 const controls=()=>descendants(elements.visits).filter(n=>n.tag==='select');
 const visible=()=>elements['visible-count'].textContent;
 try {
  await initialize();assert.equal(visible(),'Showing 8 of 8 records');
  controls()[1].value='Done';controls()[1].change();
  staff.value='staff:Mei Ling';staff.change();assert.deepEqual(names(),['Mei Ling']);assert.equal(visible(),'Showing 3 of 8 records');
  flagged.checked=true;flagged.change();assert.equal(visible(),'Showing 0 of 8 records');assert.ok(texts(elements.visits).includes('No visits match the selected filters'));
  staff.value='staff:Ali';staff.change();assert.equal(visible(),'Showing 3 of 8 records');assert.equal(controls()[1].value,'Done');
  assert.equal(texts(elements.visits).filter(t=>t.startsWith('Overlap —')).length,2);
  controls()[1].value='Late';controls()[1].change();assert.deepEqual(dailyRows(elements['daily-summary'])[0],['2026-12-08','6','0','1','3']);
  staff.value='all';staff.change();assert.equal(visible(),'Showing 4 of 8 records');assert.deepEqual(names(),['Ali','Ravi']);
  assert.equal(elements.count.textContent,'8 visits');assert.equal(elements['validation-count'].textContent,'7 valid, 1 invalid');
  elements['reset-filters'].click();assert.equal(visible(),'Showing 8 of 8 records');assert.equal(controls()[1].value,'Late');assert.equal(flagged.checked,false);
 } finally{delete globalThis.document;}
});

test('upload resets filters and statuses, unassigned works, malformed and empty data disable controls',async()=>{
 const {elements,document}=fakeDom();globalThis.document=document;
 const staff=elements['staff-filter'],flagged=elements['flagged-only'];
 const upload=async text=>{elements.upload.files=[{text:async()=>text}];await elements.upload.change();};
 try{
  await initialize();staff.value='staff:Ravi';staff.change();flagged.checked=true;flagged.change();
  await upload(JSON.stringify([{id:1,staff:'<b>x</b>',client:'A',city:'Ipoh',start:'2026-12-08 09:00',end:'2026-12-08 10:00'},null]));
  assert.equal(staff.value,'all');assert.equal(flagged.checked,false);assert.deepEqual(staff.children.map(o=>o.textContent),['All staff','<b>x</b>','Unassigned invalid records']);
  assert.equal(descendants(elements.visits).find(n=>n.tag==='select').value,'Pending');
  staff.value='unassigned';staff.change();assert.equal(elements['visible-count'].textContent,'Showing 1 of 2 records');assert.ok(texts(elements.visits).includes('Unassigned invalid records'));
  await upload('{');assert.ok(staff.disabled&&flagged.disabled&&elements['reset-filters'].disabled);assert.equal(elements['visible-count'].textContent,'');
  await upload('[]');assert.ok(staff.disabled);assert.equal(elements['visible-count'].textContent,'Showing 0 of 0 records');
 }finally{delete globalThis.document;}
});
