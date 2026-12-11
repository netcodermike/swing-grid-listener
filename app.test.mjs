import assert from 'node:assert/strict';
import { grid } from './app.mjs';
assert.deepEqual(grid(60, 50, 2), [0,.5,1,1.5]);
assert.deepEqual(grid(120, 60, 2), [0,.3,.5,.8]);
assert.equal(grid(90, 66, 8).length, 16);

assert.throws(() => grid(0, 60, 8), RangeError);
assert.throws(() => grid(Number.MIN_VALUE, 60, 8), RangeError);
assert.throws(() => grid(120, 80, 8), RangeError);
assert.throws(() => grid(120, 60, 1.5), RangeError);
