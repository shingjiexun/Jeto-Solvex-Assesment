import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeVisit, loadVisits } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';
import { buildSchedules } from '../js/scheduler.js';
import { detectOverlaps } from '../js/overlap.js';

const visit = (id, start = '09:00', end = '10:00', extra = {}) => ({
  id, staff: 'Ali', client: 'Client', city: 'Ipoh',
  start: `2026-12-08 ${start}`, end: `2026-12-08 ${end}`, ...extra
});
const schedules = raw => buildSchedules(validateVisits(raw.map(normalizeVisit)));
const flags = raw => detectOverlaps(schedules(raw));
const expected = entries => new Map(entries);

test('sample flags only Ali visits 1 and 2 in both directions', async () => {
  assert.deepEqual(detectOverlaps(buildSchedules(validateVisits((await loadVisits()).visits))), expected([[1,[2]],[2,[1]]]));
});
test('partial overlap flags both visits regardless of input order', () => {
  const a = visit(1), b = visit(2,'09:30','10:30');
  for (const list of [[a,b],[b,a]]) assert.deepEqual(flags(list),expected([[1,[2]],[2,[1]]]));
});
test('touching endpoints and positive gaps are not conflicts', () => {
  assert.equal(flags([visit(1),visit(2,'10:00','11:00'),visit(3,'11:01','12:00')]).size,0);
});
test('nested non-adjacent visits all conflict with the containing interval', () => {
  assert.deepEqual(flags([visit(8,'09:00','13:00'),visit(3,'10:00','11:00'),visit(2,'11:00','12:00')]),expected([[8,[2,3]],[3,[8]],[2,[8]]]));
});
test('identical intervals and equal starts flag every pair exactly once', () => {
  assert.deepEqual(flags([visit(9),visit(3),visit(5,'09:00','09:30')]),expected([[5,[3,9]],[3,[5,9]],[9,[3,5]]]));
});
test('overlap chains do not flag non-overlapping endpoints', () => {
  assert.deepEqual(flags([visit(1,'09:00','10:00'),visit(2,'09:30','10:30'),visit(3,'10:15','11:00')]),expected([[1,[2]],[2,[1,3]],[3,[2]]]));
});
test('different staff and case-distinct staff do not conflict; trimmed names do', () => {
  assert.deepEqual(flags([visit(1),visit(2,'09:00','10:00',{staff:' Ali '}),visit(3,'09:00','10:00',{staff:'ali'}),visit(4,'09:00','10:00',{staff:'Bob'})]),expected([[1,[2]],[2,[1]]]));
});
test('different cities do not prevent same-staff overlap detection', () => {
  assert.deepEqual(flags([visit(1),visit(2,'09:00','10:00',{city:'Kampar'})]),expected([[1,[2]],[2,[1]]]));
});
test('cross-midnight overlaps are detected across start-date sections', () => {
  const a = visit(1,'23:00','00:30',{end:'2026-12-09 00:30'});
  const b = visit(2,'00:00','01:00',{start:'2026-12-09 00:00',end:'2026-12-09 01:00'});
  assert.deepEqual(flags([b,a]),expected([[1,[2]],[2,[1]]]));
});
test('cross-midnight touching and separate dates are not conflicts', () => {
  const a = visit(1,'23:00','00:00',{end:'2026-12-09 00:00'});
  const b = visit(2,'00:00','01:00',{start:'2026-12-09 00:00',end:'2026-12-09 01:00'});
  assert.equal(flags([a,b,visit(3)]).size,0);
});
test('invalid records including both duplicate IDs are excluded', () => {
  assert.equal(flags([visit(1),visit(1),visit(2),visit(3,'09:00','08:00'),visit(4,'09:00','10:00',{client:''}),null]).size,0);
});
test('empty, single and all-invalid schedules have no overlaps', () => {
  for (const list of [[],[visit(1)],[visit(1,'10:00','09:00')]]) assert.equal(flags(list).size,0);
});
test('analysis does not mutate schedules, visit objects or errors', () => {
  const data = schedules([visit(3),visit(2),visit(1,'10:00','09:00')]);
  const before = structuredClone(data);
  const freeze = value => { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(freeze); } };
  freeze(data);
  assert.deepEqual(detectOverlaps(data),expected([[2,[3]],[3,[2]]]));
  assert.deepEqual(data,before);
});
test('conflict lists are numerically sorted, unique and fresh on every analysis', () => {
  const data = schedules([visit(10),visit(3),visit(2)]);
  const first = detectOverlaps(data);
  assert.deepEqual(first.get(10),[2,3]);
  first.get(10).push(999);
  assert.deepEqual(detectOverlaps(data).get(10),[2,3]);
});
