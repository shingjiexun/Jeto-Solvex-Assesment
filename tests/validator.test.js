import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeVisit, loadVisits } from '../js/loader.js';
import { validateVisit, validateVisits } from '../js/validator.js';
const base = { id: 1, staff: 'Ali', client: 'Client', city: 'Ipoh', start: '2026-12-08 09:00', end: '2026-12-08 10:00' };
const check = raw => validateVisit(normalizeVisit(raw));
const codes = result => result.errors.map(error => error.code);
test('valid record passes; unknown field ignored', () => assert.equal(check({ ...base, extra: true }).valid, true));
for (const field of Object.keys(base)) test(`missing ${field}`, () => {
  const raw = { ...base }; delete raw[field];
  assert.ok(check(raw).errors.some(e => e.field === field && e.code === 'MISSING_FIELD'));
});
for (const [field, value, code] of [
  ['staff', null, 'MISSING_FIELD'], ['staff', undefined, 'MISSING_FIELD'], ['client', '', 'EMPTY_FIELD'], ['city', '  ', 'EMPTY_FIELD'],
  ['id', '1', 'WRONG_TYPE'], ['id', 1.5, 'WRONG_TYPE'], ['id', 0, 'WRONG_TYPE'], ['id', -1, 'WRONG_TYPE'], ['staff', 1, 'WRONG_TYPE'],
  ['start', 'bad', 'INVALID_DATE'], ['end', 'bad', 'INVALID_DATE'], ['start', '2026-02-30 09:00', 'INVALID_DATE'], ['end', '2026-12-08 24:00', 'INVALID_DATE'],
  ['end', '2026-12-08 08:59', 'END_NOT_AFTER_START'], ['end', base.start, 'END_NOT_AFTER_START']
]) test(`${field} ${String(value)}: ${code}`, () => assert.deepEqual(codes(check({ ...base, [field]: value })), [code]));
test('one minute duration valid', () => assert.equal(check({ ...base, end: '2026-12-08 09:01' }).valid, true));
test('both dates bad, no chronology error', () => assert.deepEqual(codes(check({ ...base, start: 'bad', end: 'bad' })), ['INVALID_DATE','INVALID_DATE']));
test('multiple errors reported', () => assert.deepEqual(codes(check({ ...base, id: 0, staff: '', city: null })), ['WRONG_TYPE','EMPTY_FIELD','MISSING_FIELD']));
for (const raw of [null, [], 'text', 12]) test(`invalid record ${JSON.stringify(raw)}`, () => assert.deepEqual(codes(check(raw)), ['INVALID_RECORD']));
test('input not mutated', () => {
  const raw = Object.freeze({ ...base }); const visit = normalizeVisit(raw); Object.freeze(visit.issues); Object.freeze(visit);
  const before = structuredClone(visit); const result = validateVisit(visit);
  assert.deepEqual(visit, before); assert.notEqual(result, visit);
});
test('sample only id 7 invalid', async () => {
  const results = validateVisits((await loadVisits()).visits);
  assert.deepEqual(results.filter(v => !v.valid).map(v => v.id), [7]);
  assert.deepEqual(codes(results[6]), ['END_NOT_AFTER_START']);
});
for (const count of [2,3]) test(`${count} duplicate ids all flagged`, () => {
  const visits = Array.from({ length: count }, () => normalizeVisit(base));
  const results = validateVisits([...visits, normalizeVisit({ ...base, id: 2 })]);
  assert.ok(results.slice(0,count).every(v => !v.valid && v.errors.some(e => e.code === 'DUPLICATE_ID' && e.message.includes('1'))));
  assert.equal(results.at(-1).valid, true);
});
test('order preserved, mixed counts, empty list', () => {
  const results = validateVisits([{ ...base, id: 3 }, { ...base, id: 2, staff: '' }, base].map(normalizeVisit));
  assert.deepEqual(results.map(v => v.id), [3,2,1]); assert.equal(results.filter(v => v.valid).length, 2);
  assert.deepEqual(validateVisits([]), []);
});
