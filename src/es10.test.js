import assert from 'node:assert/strict';
import { test } from 'node:test';

test('flat aplana los niveles que se le pidan', () => {
  const anidado = [1, [2, [3, [4]]]];
  assert.deepEqual(anidado.flat(), [1, 2, [3, [4]]]);
  assert.deepEqual(anidado.flat(Infinity), [1, 2, 3, 4]);
});

test('flatMap transforma y aplana en un paso', () => {
  assert.deepEqual([1, 2, 3].flatMap((numero) => [numero, numero * 2]), [1, 2, 2, 4, 3, 6]);
});

test('trimStart y trimEnd', () => {
  assert.equal('  hola  '.trimStart(), 'hola  ');
  assert.equal('  hola  '.trimEnd(), '  hola');
});

test('catch sin parámetro cuando el error no se usa', () => {
  const esJson = (texto) => {
    try {
      JSON.parse(texto);
      return true;
    } catch {
      return false;
    }
  };
  assert.equal(esJson('{"a": 1}'), true);
  assert.equal(esJson('{a: 1}'), false);
});

test('Object.fromEntries arma un objeto a partir de pares', () => {
  assert.deepEqual(Object.fromEntries([['nombre', 'Ivan'], ['edad', 32]]), { nombre: 'Ivan', edad: 32 });
});

test('Symbol.prototype.description', () => {
  assert.equal(Symbol('mi símbolo').description, 'mi símbolo');
});
