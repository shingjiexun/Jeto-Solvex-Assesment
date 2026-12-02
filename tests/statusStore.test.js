import test from 'node:test';
import assert from 'node:assert/strict';
import { createStatusStore, VISIT_STATUSES } from '../js/statusStore.js';
import { normalizeVisit } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';

const record = { id: 1, staff: 'Ali', client: 'A', city: 'Ipoh', start: '2026-12-08 09:00', end: '2026-12-08 10:00' };
const fixture = (...records) => validateVisits(records.map(normalizeVisit));

test('status options are exactly Pending, Done and Late and frozen', () => {
  assert.deepEqual(VISIT_STATUSES, ['Pending', 'Done', 'Late']);
  assert.ok(Object.isFrozen(VISIT_STATUSES));
});
test('valid visits start Pending regardless of uploaded status', () => {
  const store = createStatusStore(fixture({...record,status:'Done'}));
  assert.equal(store.get(1), 'Pending');
});
test('Pending can become Done', () => {
  const store = createStatusStore(fixture(record));
  assert.equal(store.set(1, 'Done'), true);
  assert.equal(store.get(1), 'Done');
});
test('Pending can become Late', () => {
  const store = createStatusStore(fixture(record));
  assert.equal(store.set(1, 'Late'), true);
  assert.equal(store.get(1), 'Late');
});
test('Done, Late and Pending replace each other, including repeated changes', () => {
  const store = createStatusStore(fixture(record));
  for (const status of ['Done','Done','Late','Pending','Late','Done']) {
    assert.equal(store.set(1,status),true);
    assert.equal(store.get(1),status);
  }
});
test('multiple staff and visit IDs have independent status', () => {
  const store = createStatusStore(fixture(record,{...record,id:2,staff:'Mei Ling'}));
  store.set(1,'Done'); store.set(2,'Late');
  assert.equal(store.get(1),'Done');
  assert.equal(store.get(2),'Late');
});
test('invalid and unknown IDs cannot receive status', () => {
  const store = createStatusStore(fixture(record,{...record,id:2,city:''}));
  for (const id of [2,3,'1',undefined,null]) {
    assert.equal(store.set(id,'Done'),false);
    assert.equal(store.get(id),undefined);
  }
  assert.equal(store.get(1),'Pending');
});
test('duplicate IDs cannot receive status even if one record otherwise valid', () => {
  const store = createStatusStore(fixture(record,{...record,city:''}));
  assert.equal(store.set(1,'Done'),false);
  assert.equal(store.get(1),undefined);
});
test('unsupported status values are rejected without changing state', () => {
  const store = createStatusStore(fixture(record));
  store.set(1,'Done');
  for (const status of ['done','Late ',null,undefined,0,{},['Late']]) {
    assert.equal(store.set(1,status),false);
    assert.equal(store.get(1),'Done');
  }
});
test('new datasets have independent status stores even with reused IDs', () => {
  const original = createStatusStore(fixture(record));
  original.set(1,'Late');
  const fresh = createStatusStore(fixture({...record,client:'New client'}));
  assert.equal(fresh.get(1),'Pending');
  assert.equal(original.get(1),'Late');
});
test('status changes do not mutate validated input objects', () => {
  const visits = fixture(record,{...record,id:2});
  const before = structuredClone(visits);
  visits.forEach(Object.freeze); Object.freeze(visits);
  const store = createStatusStore(visits);
  store.set(1,'Done'); store.set(2,'Late');
  assert.deepEqual(visits,before);
});
test('empty and all-invalid datasets reject updates', () => {
  for (const visits of [[],fixture(null,{...record,end:record.start})]) {
    const store = createStatusStore(visits);
    assert.equal(store.get(1),undefined);
    assert.equal(store.set(1,'Done'),false);
  }
});
