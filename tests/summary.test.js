import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDailySummary } from '../js/summary.js';
import { createStatusStore } from '../js/statusStore.js';
import { loadVisits, normalizeVisit } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';
import { buildSchedules } from '../js/scheduler.js';
import { detectOverlaps } from '../js/overlap.js';
import { detectTravelGaps } from '../js/travelGap.js';

const record = { id:1, staff:'Ali', client:'A', city:'Ipoh', start:'2026-12-08 09:00', end:'2026-12-08 10:00' };
const zero = {total:0,done:0,late:0,flagged:0};
function summaryFixture(visits) {
  const validated = validateVisits(visits);
  const statuses = createStatusStore(validated);
  const schedules = buildSchedules(validated);
  const overlaps = detectOverlaps(schedules);
  const travelGaps = detectTravelGaps(schedules);
  return { validated,statuses,overlaps,travelGaps, result:()=>buildDailySummary(validated,statuses,overlaps,travelGaps) };
}
const fromRaw = (...records) => summaryFixture(records.map(normalizeVisit));
const day = (date,total,done=0,late=0,flagged=0) => ({date,total,done,late,flagged});

test('default sample totals include invalid record and distinct overlap and travel flags', async () => {
  const f = summaryFixture((await loadVisits()).visits);
  assert.deepEqual(f.result(),{days:[day('2026-12-08',6,0,0,3),day('2026-12-09',2,0,0,1)],undated:zero});
});
test('Done and Late immediately change counts including valid flagged visits', async () => {
  const f = summaryFixture((await loadVisits()).visits);
  f.statuses.set(2,'Done'); f.statuses.set(3,'Late'); f.statuses.set(8,'Done');
  assert.deepEqual(f.result().days,[day('2026-12-08',6,1,1,3),day('2026-12-09',2,1,0,1)]);
});
test('changing status removes old count; Pending is neither Done nor Late', () => {
  const f = fromRaw(record);
  f.statuses.set(1,'Done'); assert.deepEqual(f.result().days,[day('2026-12-08',1,1)]);
  f.statuses.set(1,'Late'); assert.deepEqual(f.result().days,[day('2026-12-08',1,0,1)]);
  f.statuses.set(1,'Pending'); assert.deepEqual(f.result().days,[day('2026-12-08',1)]);
});
test('all staff share a daily row and dates are ordered regardless of input order', () => {
  const f = fromRaw({...record,id:3,start:'2026-12-09 09:00',end:'2026-12-09 10:00'}, {...record,id:2,staff:'Bob'},record);
  f.statuses.set(2,'Late');
  assert.deepEqual(f.result().days,[day('2026-12-08',2,0,1),day('2026-12-09',1)]);
});
test('UTC start date determines summary even for a midnight crossing', () => {
  const f = fromRaw({...record,start:'2026-12-08 23:59',end:'2026-12-09 01:00'});
  assert.deepEqual(f.result().days,[day('2026-12-08',1)]);
});
test('overlap-only, travel-only and dual flags count each record once', async () => {
  const f = summaryFixture((await loadVisits()).visits);
  assert.ok(f.overlaps.has(1)); assert.ok(!f.travelGaps.has(1));
  assert.ok(f.overlaps.has(2)); assert.ok(f.travelGaps.has(2));
  assert.ok(!f.overlaps.has(3)); assert.ok(f.travelGaps.has(3));
  assert.equal(f.result().days[0].flagged,3);
});
test('invalid records with start dates include missing staff and invalid ends', () => {
  const f = fromRaw({...record,staff:null},{...record,id:2,end:'invalid'});
  assert.deepEqual(f.result(),{days:[day('2026-12-08',2,0,0,2)],undated:zero});
});
test('invalid records without usable start date go into unknown date bucket', () => {
  const f = fromRaw(record,{...record,id:2,start:'bad'},null,42,{});
  assert.deepEqual(f.result(),{days:[day('2026-12-08',1)],undated:{total:4,done:0,late:0,flagged:4}});
});
test('duplicate IDs count as separate invalid records and cannot contribute status', () => {
  const f = fromRaw(record,{...record,staff:'Bob'}, {...record,id:2});
  assert.equal(f.statuses.set(1,'Done'),false);
  assert.deepEqual(f.result().days,[day('2026-12-08',3,0,0,2)]);
});
test('invalid records cannot count as Done or Late even with a supplied status', () => {
  const f = fromRaw({...record,end:'bad'});
  assert.deepEqual(buildDailySummary(f.validated,new Map([[1,'Done']]),new Map(),new Map()).days,[day('2026-12-08',1,0,0,1)]);
});
test('empty dataset produces no dated or undated totals', () => {
  assert.deepEqual(fromRaw().result(),{days:[],undated:zero});
});
test('all-invalid datasets still produce daily and unknown-date totals', () => {
  assert.deepEqual(fromRaw({...record,end:record.start},null).result(),{days:[day('2026-12-08',1,0,0,1)],undated:{total:1,done:0,late:0,flagged:1}});
});
test('timestamp zero is a usable date rather than an unknown date', () => {
  const f = fromRaw({...record,start:'1970-01-01 00:00',end:'1970-01-01 01:00'});
  assert.deepEqual(f.result().days,[day('1970-01-01',1)]);
});
test('summary is repeatable, returns fresh buckets and leaves input and flags unchanged', async () => {
  const f = summaryFixture((await loadVisits()).visits);
  const before = structuredClone({visits:f.validated,overlaps:f.overlaps,travelGaps:f.travelGaps});
  f.validated.forEach(Object.freeze); Object.freeze(f.validated);
  f.statuses.set(2,'Done');
  const a = f.result(); const b = f.result();
  assert.deepEqual(a,b); assert.notEqual(a.days[0],b.days[0]);
  a.days[0].total = 99;
  assert.equal(f.result().days[0].total,6);
  assert.deepEqual({visits:f.validated,overlaps:f.overlaps,travelGaps:f.travelGaps},before);
  assert.equal(f.statuses.get(2),'Done');
});
test('sum of dated and unknown totals equals dataset length with no double counting', async () => {
  const f = summaryFixture([...(await loadVisits()).visits,normalizeVisit(null)]);
  const s = f.result();
  assert.equal(s.days.reduce((sum,row)=>sum+row.total,0)+s.undated.total,9);
  assert.equal(s.days.reduce((sum,row)=>sum+row.flagged,0)+s.undated.flagged,5);
});
