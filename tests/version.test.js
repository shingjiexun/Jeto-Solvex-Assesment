import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APP_VERSION } from '../js/version.js';
test('package and application versions match SemVer', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(pkg.version, APP_VERSION);
  assert.equal(APP_VERSION, '0.5.0');
  assert.ok(readFileSync(new URL("../dist/app.bundle.js", import.meta.url), "utf8").includes(APP_VERSION));
  assert.match(APP_VERSION, /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
});
