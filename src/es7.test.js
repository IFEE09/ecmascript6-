import assert from 'node:assert/strict';
import { test } from 'node:test';

test('includes dice si un valor está en el arreglo', () => {
  const numeros = [1, 2, 3, 7, 8, NaN];
  assert.equal(numeros.includes(7), true);
  assert.equal(numeros.includes(9), false);
  assert.equal(numeros.includes(NaN), true); // indexOf no lo encuentra.
  assert.equal(numeros.indexOf(NaN), -1);
});

test('operador de potencia', () => {
  assert.equal(5 ** 6, Math.pow(5, 6));
  assert.equal(2 ** 3 ** 2, 512); // Se resuelve de derecha a izquierda: 2 ** 9.
});
