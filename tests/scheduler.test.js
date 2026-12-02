import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSchedules, compareVisits, sortByStart, groupByStaff, formatDate, formatTime, formatVisitTime } from '../js/scheduler.js';
import { loadVisits, normalizeVisit, parseDateTime } from '../js/loader.js';
import { validateVisits } from '../js/validator.js';

const raw = (id, overrides = {}) => ({ id, staff: 'Ali', client: 'Client', city: 'Ipoh', start: '2026-12-08 09:00', end: '2026-12-08 10:00', ...overrides });
const validated = records => validateVisits(records.map(normalizeVisit));
const ids = visits => visits.map(v => v.id);
const timeline = staff => staff.days.flatMap(day => day.visits);

test('sample schedules and invalid record 7', async () => {
  const result = buildSchedules(validateVisits((await loadVisits()).visits));
  assert.deepEqual(result.staff.map(s => s.name), ['Ali', 'Mei Ling', 'Ravi']);
  assert.deepEqual(result.staff.map(s => ids(timeline(s))), [[1, 2, 3], [4, 5, 6], [8]]);
  assert.deepEqual(ids(result.staff[2].invalid), [7]);
  assert.equal(result.staff[2].invalid[0].errors[0].code, 'END_NOT_AFTER_START');
});
test('unsorted input sorts and sorted input remains ordered', () => {
  const list = validated([raw(2, { start: '2026-12-08 09:30' }), raw(1)]);
  assert.deepEqual(ids(sortByStart(list)), [1, 2]);
  assert.deepEqual(sortByStart(sortByStart(list)), sortByStart(list));
  assert.ok(compareVisits(list[0], list[1]) > 0);
});
test('start ties use end then id for all six permutations', () => {
  const a = raw(3, { end: '2026-12-08 11:00' });
  const b = raw(2); const c = raw(1);
  for (const p of [[a,b,c],[a,c,b],[b,a,c],[b,c,a],[c,a,b],[c,b,a]]) {
    assert.deepEqual(ids(sortByStart(validated(p))), [1,2,3]);
  }
});
test('dates group and sort across days', () => {
  const result = buildSchedules(validated([raw(2, { start: '2026-12-09 09:00', end: '2026-12-09 10:00' }), raw(1)]));
  assert.deepEqual(result.staff[0].days.map(d => [d.date, ids(d.visits)]), [['2026-12-08',[1]],['2026-12-09',[2]]]);
});
test('midnight crossing uses start date and displays end date', () => {
  const list = validated([raw(2, { start: '2026-12-09 00:00', end: '2026-12-09 01:00' }), raw(1, { start: '2026-12-08 23:59', end: '2026-12-09 00:30' })]);
  const s = buildSchedules(list).staff[0];
  assert.deepEqual(ids(timeline(s)), [1,2]);
  assert.equal(s.days[0].date, '2026-12-08');
  assert.equal(formatVisitTime(s.days[0].visits[0]), '23:59 – 2026-12-09 00:30');
});
test('staff groups trim names, preserve case, and separate identical times', () => {
  const list = validated([raw(1,{staff:' ali '}),raw(2,{staff:'Ali '}),raw(3,{staff:' Ali'}),raw(4,{staff:'Bob'})]);
  const result = buildSchedules(list);
  assert.deepEqual(result.staff.map(s => s.name), ['Ali','Bob','ali']);
  assert.deepEqual(result.staff.map(s => ids(timeline(s))), [[2,3],[4],[1]]);
  assert.equal(groupByStaff(list).groups.size, 3);
});
test('staff order compares Unicode code points, not locale or UTF-16 units', () => {
  const result = buildSchedules(validated([raw(1,{staff:'\u{10000}'}),raw(2,{staff:'\uE000'}),raw(3,{staff:'Z'}),raw(4,{staff:'a'})]));
  assert.deepEqual(result.staff.map(s=>s.name), ['Z','a','\uE000','\u{10000}']);
});
test('invalid staff records retain original order and errors', () => {
  const list = validated([raw(3,{end:'bad'}),raw(1),raw(2,{client:''})]);
  const s = buildSchedules(list).staff[0];
  assert.deepEqual(ids(timeline(s)), [1]);
  assert.deepEqual(ids(s.invalid), [3,2]);
  assert.deepEqual(s.invalid.map(v=>v.errors), [list[0].errors,list[2].errors]);
});
test('missing blank non-string staff and non-object records are unassigned', () => {
  const list = validated([raw(1,{staff:undefined}),raw(2,{staff:' '}),raw(3,{staff:9}),null,[], 'bad', 42]);
  const result = buildSchedules(list);
  assert.deepEqual(result.staff, []);
  assert.deepEqual(result.unassigned, list);
  assert.ok(result.unassigned.every(v=>!v.valid));
});
test('duplicate IDs remain invalid in their staff sections', () => {
  const result = buildSchedules(validated([raw(1),raw(1,{staff:'Bob'}),raw(2)]));
  assert.deepEqual(result.staff.map(s=>ids(timeline(s))), [[2],[]]);
  assert.deepEqual(result.staff.map(s=>ids(s.invalid)), [[1],[1]]);
  assert.ok(result.staff.every(s=>s.invalid[0].errors.some(e=>e.code==='DUPLICATE_ID')));
});
test('all invalid records have no timeline', () => {
  const result = buildSchedules(validated([raw(1,{end:'bad'}),raw(2,{staff:'Bob',city:''})]));
  assert.ok(result.staff.every(s=>s.days.length===0 && s.invalid.length===1));
});
test('single visit and empty input', () => {
  assert.deepEqual(buildSchedules([]), {staff:[],unassigned:[]});
  assert.deepEqual(ids(timeline(buildSchedules(validated([raw(1)])).staff[0])), [1]);
});
test('scheduler does not mutate input or visit objects', () => {
  const list = validated([raw(2,{start:'2026-12-08 09:30'}),raw(1),raw(3,{end:'bad'})]);
  const before = structuredClone(list);
  list.forEach(Object.freeze); Object.freeze(list);
  buildSchedules(list); sortByStart(list); groupByStaff(list);
  assert.deepEqual(list,before);
  assert.deepEqual(ids(list),[2,1,3]);
});
test('formatting uses fixed UTC timestamps independent of timezone', () => {
  for (const time of ['09:00','00:00','23:59']) {
    const stamp = parseDateTime(`2026-12-08 ${time}`).value;
    assert.equal(formatTime(stamp),time);
    assert.equal(formatDate(stamp),'2026-12-08');
  }
  assert.equal(formatTime(Date.UTC(2026,11,8,9,0)), '09:00');
  assert.equal(formatVisitTime(validated([raw(1)])[0]),'09:00 – 10:00');
});
