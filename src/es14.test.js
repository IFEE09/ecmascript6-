import assert from 'node:assert/strict';
import { test } from 'node:test';

test('toSorted, toReversed, toSpliced y with devuelven copias', () => {
  const original = [3, 1, 2];
  assert.deepEqual(original.toSorted(), [1, 2, 3]);
  assert.deepEqual(original.toReversed(), [2, 1, 3]);
  assert.deepEqual(original.toSpliced(0, 1), [1, 2]);
  assert.deepEqual(original.with(0, 9), [9, 1, 2]);
  assert.deepEqual(original, [3, 1, 2]);
});

test('findLast y findLastIndex buscan desde el final', () => {
  const numeros = [1, 2, 3, 4, 5];
  assert.equal(numeros.findLast((numero) => numero % 2 === 0), 4);
  assert.equal(numeros.findLastIndex((numero) => numero % 2 === 0), 3);
});
