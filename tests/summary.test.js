import test from 'node:test';
import assert from 'node:assert/strict';
import * as stub from '../js/summary.js';
test('summary remains a stub', () => assert.deepEqual(Object.keys(stub), []));
