import assert from 'node:assert/strict';
import { test } from 'node:test';

test('Object.groupBy agrupa por la clave que se le indique', () => {
  const personas = [{ nombre: 'Ana', edad: 17 }, { nombre: 'Luis', edad: 30 }, { nombre: 'Eva', edad: 45 }];
  const { mayores, menores } = Object.groupBy(personas, ({ edad }) => (edad >= 18 ? 'mayores' : 'menores'));
  assert.deepEqual(mayores.map(({ nombre }) => nombre), ['Luis', 'Eva']);
  assert.equal(menores.length, 1);
});

test('Promise.withResolvers entrega la promesa y cómo resolverla', async () => {
  const { promise, resolve } = Promise.withResolvers();
  resolve('listo');
  assert.equal(await promise, 'listo');
});

test('la bandera v permite operar conjuntos de caracteres', () => {
  const letraSinVocal = /^[\p{Letter}--[aeiou]]$/v;
  assert.equal(letraSinVocal.test('ñ'), true);
  assert.equal(letraSinVocal.test('a'), false);
});
