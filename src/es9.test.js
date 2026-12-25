import assert from 'node:assert/strict';
import { test } from 'node:test';

test('rest y spread en objetos', () => {
  const persona = { nombre: 'Ivan', edad: 29, pais: 'MX' };
  const { nombre, ...resto } = persona;
  assert.equal(nombre, 'Ivan');
  assert.deepEqual(resto, { edad: 29, pais: 'MX' });
  assert.deepEqual({ ...persona, edad: 30 }, { nombre: 'Ivan', edad: 30, pais: 'MX' });
});

test('finally corre siempre y no cambia el resultado', async () => {
  const pasos = [];
  const valor = await Promise.resolve('listo').finally(() => { pasos.push('limpiar'); });
  await assert.rejects(Promise.reject(new Error('falló')).finally(() => { pasos.push('limpiar'); }));
  assert.equal(valor, 'listo');
  assert.deepEqual(pasos, ['limpiar', 'limpiar']);
});

test('grupos con nombre en expresiones regulares', () => {
  const { groups } = /(?<anio>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})/.exec('2018-04-20');
  assert.deepEqual({ ...groups }, { anio: '2018', mes: '04', dia: '20' });
});

test('for await recorre valores que llegan con el tiempo', async () => {
  async function* paginas() {
    yield 'página 1';
    yield 'página 2';
  }
  const leidas = [];
  for await (const pagina of paginas()) leidas.push(pagina);
  assert.deepEqual(leidas, ['página 1', 'página 2']);
});
