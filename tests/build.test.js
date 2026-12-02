import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';
import { buildBundle, buildProject } from '../scripts/build.js';
import { fakeDom } from '../test-support/dom.js';
const bundle = readFileSync(new URL('../dist/app.bundle.js', import.meta.url), 'utf8');
test('deterministic bundle matches fresh build', () => { assert.equal(bundle, buildProject()); assert.equal(buildProject(), buildProject()); });
test('classic script has no module statements and parses', () => { assert.doesNotMatch(bundle, /^\s*(import|export)\b/m); new Script(bundle); });
test('bundle starts with no fetch and validates embedded sample', async () => {
  const { elements, document } = fakeDom();
  await runInNewContext(bundle, { document });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(elements.count.textContent, '8 visits');
  assert.equal(elements.source.textContent, 'Source: embedded sample');
  assert.equal(elements['validation-count'].textContent, '7 valid, 1 invalid');
  assert.equal(elements.version.textContent, 'v0.7.0');
  assert.deepEqual(elements.visits.children.map(s => s.children[0].textContent), ['Ali', 'Mei Ling', 'Ravi']);
  const texts = node => [node.textContent, ...node.children.flatMap(texts)];
  assert.deepEqual(texts(elements.visits).filter(t=>t.startsWith('Overlap —')), ['Overlap — conflicting visit IDs: 2', 'Overlap — conflicting visit IDs: 1']);
  const warning = 'Travel gap — visits 2 → 3: Ipoh → Kampar; 30 min available; 60 min required';
  assert.deepEqual(texts(elements.visits).filter(t=>t.startsWith('Travel gap —')), [warning,warning]);
  const descendants = node => [node,...node.children.flatMap(descendants)];
  const controls = descendants(elements.visits).filter(n=>n.tag==='select');
  const rows = () => descendants(elements['daily-summary']).filter(n=>n.tag==='tbody').flatMap(n=>n.children.map(r=>r.children.map(c=>c.textContent)));
  assert.equal(controls.length,7);
  assert.deepEqual(rows(),[['2026-12-08','6','0','0','3'],['2026-12-09','2','0','0','1']]);
  controls[1].value='Done'; controls[1].change();
  assert.deepEqual(rows()[0],['2026-12-08','6','1','0','3']);
  controls[1].value='Late'; controls[1].change();
  assert.deepEqual(rows()[0],['2026-12-08','6','0','1','3']);
  elements['flagged-only'].checked=true; elements['flagged-only'].change();
  assert.equal(elements['visible-count'].textContent,'Showing 4 of 8 records');
  elements['staff-filter'].value='staff:Ali'; elements['staff-filter'].change();
  assert.equal(elements['visible-count'].textContent,'Showing 3 of 8 records');
  assert.equal(descendants(elements.visits).filter(n=>n.tag==='select')[1].value,'Late');
  assert.deepEqual(rows()[0],['2026-12-08','6','0','1','3']);
});
test('HTML uses local classic bundle', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<script src="dist\/app\.bundle\.js"><\/script>/);
  assert.doesNotMatch(html, /<script[^>]*(type="module"|https?:)/);
});
test('duplicate top-level declarations fail build', () => {
  for (const declaration of ['const same = 1;', 'function same() {}', 'var same = 1;']) {
    assert.throws(() => buildBundle([{ name: 'a', source: declaration }, { name: 'b', source: declaration }]), /duplicate top-level name/);
  }
});
