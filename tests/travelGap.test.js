import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeVisit, loadVisits } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';
import { buildSchedules } from '../js/scheduler.js';
import { detectOverlaps } from '../js/overlap.js';
import { detectTravelGaps, TRAVEL_GAP_MINUTES } from '../js/travelGap.js';

const visit = (id, start = '09:00', end = '10:00', extra = {}) => ({
  id, staff: 'Ali', client: 'Client', city: 'Ipoh',
  start: `2026-12-08 ${start}`, end: `2026-12-08 ${end}`, ...extra
});
const schedules = raw => buildSchedules(validateVisits(raw.map(normalizeVisit)));
const flags = raw => detectTravelGaps(schedules(raw));
const pair = (previousId, nextId, gapMinutes, fromCity = 'Ipoh', toCity = 'Kampar') => ({ previousId, nextId, fromCity, toCity, gapMinutes });
const both = gap => new Map([[gap.previousId,[gap]],[gap.nextId,[gap]]]);
const nextVisit = (start, end = '12:00', extra = {}) => visit(2,start,end,{city:'Kampar',...extra});

test('sample flags only Ali visits 2 and 3 for the 30-minute intercity gap', async () => {
  const data = buildSchedules(validateVisits((await loadVisits()).visits));
  assert.deepEqual(detectTravelGaps(data),both(pair(2,3,30)));
  assert.deepEqual(detectOverlaps(data),new Map([[1,[2]],[2,[1]]]));
});
test('30-minute gap flags both visits and ignores input order', () => {
  const a = visit(1), b = nextVisit('10:30');
  for (const input of [[a,b],[b,a]]) assert.deepEqual(flags(input),both(pair(1,2,30)));
});
test('59 minutes is below the travel threshold', () => {
  assert.deepEqual(flags([visit(1),nextVisit('10:59')]),both(pair(1,2,59)));
});
test('exactly 60 minutes is allowed', () => {
  assert.equal(TRAVEL_GAP_MINUTES,60);
  assert.equal(flags([visit(1),nextVisit('11:00')]).size,0);
});
test('61 minutes and longer gaps are allowed', () => {
  assert.equal(flags([visit(1),nextVisit('11:01')]).size,0);
  assert.equal(flags([visit(1),nextVisit('11:59')]).size,0);
});
test('zero-minute intercity gap is flagged without an overlap', () => {
  const data = schedules([visit(1),nextVisit('10:00')]);
  assert.deepEqual(detectTravelGaps(data),both(pair(1,2,0)));
  assert.equal(detectOverlaps(data).size,0);
});
test('negative intercity gaps retain independent overlap and travel flags', () => {
  const data = schedules([visit(1),nextVisit('09:30')]);
  assert.deepEqual(detectTravelGaps(data),both(pair(1,2,-30)));
  assert.deepEqual(detectOverlaps(data),new Map([[1,[2]],[2,[1]]]));
});
test('same city including case and whitespace differences has no travel flag', () => {
  for (const city of ['Ipoh',' ipoh ','IPOH']) {
    assert.equal(flags([visit(1),nextVisit('09:30','11:00',{city})]).size,0);
    assert.equal(flags([visit(1),nextVisit('10:00','11:00',{city})]).size,0);
  }
});
test('different staff and case-distinct staff are separate; trimmed staff names group', () => {
  for (const staff of ['Bob','ali']) assert.equal(flags([visit(1),nextVisit('10:30','11:00',{staff})]).size,0);
  assert.deepEqual(flags([visit(1),nextVisit('10:30','11:00',{staff:' Ali '})]),both(pair(1,2,30)));
});
test('cross-midnight travel uses actual timestamps including a visit spanning midnight', () => {
  const a = visit(1,'23:00','23:59',{end:'2026-12-09 00:15'});
  const b = nextVisit('00:45','01:30',{start:'2026-12-09 00:45',end:'2026-12-09 01:30'});
  assert.deepEqual(flags([b,a]),both(pair(1,2,30)));
  assert.equal(flags([a,{...b,start:'2026-12-09 01:15'}]).size,0);
});
test('same-staff visits on different dates with a long gap are not flagged', () => {
  assert.equal(flags([visit(1),nextVisit('09:00','10:00',{start:'2026-12-09 09:00',end:'2026-12-09 10:00'})]).size,0);
});
test('invalid records and duplicate IDs do not interrupt consecutive valid visits', () => {
  const a = visit(1), b = nextVisit('10:30');
  const bad = visit(3,'10:10','10:20',{city:'',client:''});
  const duplicate = visit(4,'10:20','10:25');
  assert.deepEqual(flags([a,b,bad,duplicate,duplicate,null]),both(pair(1,2,30)));
});
test('only consecutive visits are compared, not all overlapping pairs', () => {
  const data = schedules([visit(1,'09:00','13:00'),visit(2,'10:00','11:00'),visit(3,'11:30','12:30',{city:'Kampar'})]);
  assert.deepEqual(detectTravelGaps(data),both(pair(2,3,30)));
  assert.deepEqual(detectOverlaps(data),new Map([[1,[2,3]],[2,[1]],[3,[1]]]));
});
test('middle visit can have two travel warnings in chronological pair order', () => {
  const a = pair(1,2,15), b = pair(2,3,20,'Kampar','Taiping');
  assert.deepEqual(flags([visit(3,'11:35','12:30',{city:'Taiping'}),visit(1),nextVisit('10:15','11:15')]),new Map([[1,[a]],[2,[a,b]],[3,[b]]]));
});
test('equal starts use the existing end-time and ID tie breaks', () => {
  const a = visit(7,'09:00','09:30'), b = visit(3,'09:00','10:00',{city:'Kampar'}), c = visit(9,'09:00','10:00',{city:'Taiping'});
  const first = pair(7,3,-30), second = pair(3,9,-60,'Kampar','Taiping');
  for (const raw of [[c,b,a],[b,a,c],[a,c,b]]) assert.deepEqual(flags(raw),new Map([[7,[first]],[3,[first,second]],[9,[second]]]));
});
test('empty, single and all-invalid schedules have no travel flags', () => {
  for (const raw of [[],[visit(1)],[visit(1,'10:00','09:00'),null]]) assert.equal(flags(raw).size,0);
});
test('travel analysis does not mutate input and returns fresh results', () => {
  const data = schedules([nextVisit('10:30'),visit(1),null]);
  const before = structuredClone(data);
  const freeze = value => { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(freeze); } };
  freeze(data);
  const result = detectTravelGaps(data);
  assert.deepEqual(result,both(pair(1,2,30)));
  result.get(1)[0].gapMinutes = 999;
  result.get(1).push({});
  assert.deepEqual(detectTravelGaps(data),both(pair(1,2,30)));
  assert.deepEqual(data,before);
});
