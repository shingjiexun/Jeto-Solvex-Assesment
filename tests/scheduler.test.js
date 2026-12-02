import test from 'node:test';
import assert from 'node:assert/strict';
import * as stub from '../js/scheduler.js';
test('scheduler remains a stub', () => assert.deepEqual(Object.keys(stub), []));
