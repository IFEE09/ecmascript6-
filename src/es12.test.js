import assert from 'node:assert/strict';
import { test } from 'node:test';

test('replaceAll cambia todas las apariciones; replace, solo la primera', () => {
  assert.equal('hey hello'.replace('e', 'a'), 'hay hello');
  assert.equal('hey hello'.replaceAll('e', 'a'), 'hay hallo');
});

test('Promise.any devuelve la primera que se cumple', async () => {
  const primera = await Promise.any([Promise.reject(new Error('1')), Promise.resolve('2'), Promise.resolve('3')]);
  assert.equal(primera, '2');
  await assert.rejects(Promise.any([Promise.reject(new Error('1'))]), AggregateError);
});

test('asignación lógica: ||=, &&= y ??=', () => {
  const opciones = { reintentos: 0, titulo: '', sesion: 'abc' };
  opciones.reintentos ??= 3; // Ya tenía valor: se queda en 0.
  opciones.titulo ||= 'Sin título'; // Estaba vacío: se reemplaza.
  opciones.sesion &&= 'oculta'; // Existía: se reemplaza.
  assert.deepEqual(opciones, { reintentos: 0, titulo: 'Sin título', sesion: 'oculta' });
});

test('separadores numéricos', () => {
  assert.equal(1_000_000, 1000000);
});

test('WeakRef apunta a un objeto sin impedir que se libere de memoria', () => {
  const objeto = { nombre: 'temporal' };
  const referencia = new WeakRef(objeto);
  assert.equal(referencia.deref(), objeto); // Sería undefined si ya se hubiera liberado.
});
