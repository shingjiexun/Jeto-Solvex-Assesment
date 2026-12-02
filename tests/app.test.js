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
    await upload('[{}]');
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
    await upload('{');
    assert.equal(elements.error.textContent,'Malformed JSON');
    assert.equal(elements.visits.children.length,0);
    await upload('[]');
    assert.equal(elements.count.textContent,'0 visits');
    assert.ok(texts(elements.visits).includes('No visits'));
  } finally { delete globalThis.document; }
});
