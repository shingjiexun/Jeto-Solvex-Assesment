import test from 'node:test';
import assert from 'node:assert/strict';
import * as stub from '../js/validator.js';
test('validator remains a stub', () => assert.deepEqual(Object.keys(stub), []));
