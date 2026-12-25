import assert from 'node:assert/strict';
import { test } from 'node:test';
import pais from './modulos/pais.json' with { type: 'json' };

test('import de JSON con atributos', () => {
  assert.equal(pais.clave, 'MX');
});

test('métodos de iteradores: transforman sin crear arreglos intermedios', () => {
  function* naturales() {
    let numero = 1;
    while (true) yield numero++;
  }
  // La serie es infinita, pero solo se calcula lo que take pide.
  const cuadradosPares = naturales().map((n) => n ** 2).filter((n) => n % 2 === 0).take(3).toArray();
  assert.deepEqual(cuadradosPares, [4, 16, 36]);
});

test('operaciones de conjuntos en Set', () => {
  const front = new Set(['html', 'css', 'js']);
  const back = new Set(['js', 'sql']);
  assert.deepEqual([...front.intersection(back)], ['js']);
  assert.deepEqual([...front.difference(back)], ['html', 'css']);
  assert.equal(front.union(back).size, 4);
  assert.equal(new Set(['js']).isSubsetOf(front), true);
});

test('Promise.try unifica errores inmediatos y asíncronos', async () => {
  assert.equal(await Promise.try(() => 'valor'), 'valor');
  await assert.rejects(Promise.try(() => { throw new Error('inmediato'); }), /inmediato/);
});

test('RegExp.escape permite buscar texto literal', () => {
  assert.equal(new RegExp(RegExp.escape('1+1')).test('1+1=2'), true);
  assert.equal(/1+1/.test('1+1=2'), false);
});
