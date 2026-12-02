import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseDateTime, normalizeVisit, parseVisitsJson, loadVisits } from '../js/loader.js';
const sample = readFileSync(new URL('../data/visits.json', import.meta.url), 'utf8');

test('valid date and leap day', () => {
  assert.deepEqual(parseDateTime('2026-12-08 09:00'), { ok: true, value: Date.UTC(2026, 11, 8, 9) });
  assert.equal(parseDateTime('2028-02-29 00:00').ok, true);
  assert.equal(parseDateTime('2000-02-29 00:00').ok, true);
  assert.equal(parseDateTime('0004-02-29 00:00').ok, true);
});
for (const input of ['2026-02-29 09:00', '1900-02-29 00:00', '2026/12/08 09:00', '2026-12-08T09:00', '2026-12-08', '2026-12-08 09:00:00', '2026-13-08 09:00', '2026-00-08 09:00', '2026-12-00 09:00', '2026-12-32 09:00', '2026-02-30 09:00', '2026-04-31 09:00', '2026-12-08 24:00', '2026-12-08 09:60', '', '   ', null, undefined, 123, '2026-12-08 09:00\n']) {
  test(`reject date ${String(JSON.stringify(input))}`, () => {
    const result = parseDateTime(input);
    assert.equal(result.ok, false);
    assert.equal(typeof result.error, 'string');
  });
}
test('deterministic and increasing timestamps', () => {
  const a = parseDateTime('2026-12-08 09:00');
  assert.deepEqual(a, parseDateTime('2026-12-08 09:00'));
  assert.ok(parseDateTime('2026-12-08 09:01').value > a.value);
});
test('sample has eight visits; record 7 has no parse issues', () => {
  const result = parseVisitsJson(sample);
  assert.equal(result.ok, true);
  assert.equal(result.visits.length, 8);
  assert.ok(result.visits.every(v => v.issues.length === 0));
  assert.ok(result.visits[6].endTs < result.visits[6].startTs);
});
for (const input of ['', '  ', '{', '{}', '"hello"', null]) {
  test(`reject JSON ${JSON.stringify(input)}`, () => assert.equal(parseVisitsJson(input).ok, false));
}
test('empty array is valid', () => assert.deepEqual(parseVisitsJson('[]'), { ok: true, visits: [] }));
test('raw unchanged and bad date recorded', () => {
  const raw = Object.freeze({ ...JSON.parse(sample)[0], start: 'bad' });
  const before = JSON.stringify(raw);
  const result = normalizeVisit(raw);
  assert.equal(result.raw, raw);
  assert.equal(JSON.stringify(raw), before);
  assert.equal(result.startTs, null);
  assert.equal(result.issues.length, 1);
  assert.match(result.issues[0], /^start:/);
  assert.equal(result.id, raw.id);
  assert.equal(normalizeVisit(null).issues.length, 2);
});
test('fetch success', async () => {
  const result = await loadVisits(async path => {
    assert.equal(path, 'data/visits.json');
    return { ok: true, text: async () => sample };
  });
  assert.equal(result.source, 'fetched');
  assert.equal(result.visits.length, 8);
});
test('network and HTTP failure use matching embedded sample', async () => {
  for (const fetcher of [async () => { throw new Error('offline'); }, async () => ({ ok: false })]) {
    const result = await loadVisits(fetcher);
    assert.equal(result.source, 'embedded fallback');
    assert.deepEqual(result.visits, parseVisitsJson(sample).visits);
  }
});
test('malformed fetched data reports error instead of masking it', async () => {
  const result = await loadVisits(async () => ({ ok: true, text: async () => '{' }));
  assert.equal(result.ok, false);
  assert.equal(result.source, 'fetched');
});
