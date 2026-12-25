import assert from 'node:assert/strict';
import { test } from 'node:test';

const equipo = { frontend: 'Farid', backend: 'Maynor', designer: 'Pil' };

test('Object.entries y Object.values', () => {
  assert.deepEqual(Object.entries(equipo)[0], ['frontend', 'Farid']);
  assert.deepEqual(Object.values(equipo), ['Farid', 'Maynor', 'Pil']);
});

test('padStart y padEnd rellenan hasta el largo indicado', () => {
  assert.equal('7'.padStart(3, '0'), '007');
  assert.equal('Hello'.padEnd(8, '-'), 'Hello---');
});

test('coma final también en parámetros y llamadas', () => {
  const sumar = (
    a,
    b,
  ) => a + b;
  assert.equal(sumar(1, 2), 3);
});

test('async/await: promesas que se leen como código normal', async () => {
  const pedir = async (falla) => {
    if (falla) throw new Error('Error de prueba');
    return 'Hola mundo';
  };
  assert.equal(await pedir(false), 'Hola mundo');

  try {
    await pedir(true);
    assert.fail('debió fallar');
  } catch (error) {
    assert.equal(error.message, 'Error de prueba');
  }
});
