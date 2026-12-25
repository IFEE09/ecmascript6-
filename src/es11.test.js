import assert from 'node:assert/strict';
import { test } from 'node:test';

test('import() carga un módulo solo cuando hace falta', async () => {
  const { saludar } = await import('./modulos/saludo.js');
  assert.equal(saludar('mundo'), '¡Hola, mundo!');
});

test('BigInt: enteros sin límite de tamaño', () => {
  assert.equal(Number.MAX_SAFE_INTEGER + 1, Number.MAX_SAFE_INTEGER + 2); // Number pierde precisión.
  assert.equal(9007199254740991n + 2n, 9007199254740993n);
  assert.equal(BigInt('9007199254740993'), 9007199254740993n);
});

test('Promise.allSettled espera a todas, aunque alguna falle', async () => {
  const resultados = await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error('no'))]);
  assert.deepEqual(resultados.map(({ status }) => status), ['fulfilled', 'rejected']);
});

test('globalThis es el objeto global en cualquier entorno', () => {
  assert.equal(globalThis.setTimeout, setTimeout);
});

test('?? solo reemplaza null y undefined; || también 0 y \'\'', () => {
  assert.equal(null ?? 'respaldo', 'respaldo');
  assert.equal(0 ?? 10, 0);
  assert.equal(0 || 10, 10);
});

test('?. se detiene si algo no existe, sin lanzar error', () => {
  const usuario = {};
  assert.equal(usuario?.perfil?.correo, undefined);
  assert.equal(usuario.saludar?.(), undefined);
  assert.throws(() => usuario.perfil.correo, TypeError);
});
