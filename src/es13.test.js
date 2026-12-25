import assert from 'node:assert/strict';
import { test } from 'node:test';

// await fuera de una función async: solo en módulos.
const configuracion = await Promise.resolve({ idioma: 'es' });

test('await en el nivel superior del módulo', () => {
  assert.equal(configuracion.idioma, 'es');
});

test('campos y métodos privados con #', () => {
  class Cuenta {
    #saldo = 0;

    #validar(importe) {
      if (importe <= 0) throw new RangeError('Importe inválido');
    }

    depositar(importe) {
      this.#validar(importe);
      this.#saldo += importe;
    }

    get saldo() { return this.#saldo; }

    static esCuenta(objeto) { return #saldo in objeto; }
  }

  const cuenta = new Cuenta();
  cuenta.depositar(100);
  assert.equal(cuenta.saldo, 100);
  assert.deepEqual(Object.keys(cuenta), []);
  assert.throws(() => cuenta.depositar(-1), RangeError);
  assert.equal(Cuenta.esCuenta({}), false);
});

test('campos y bloques estáticos', () => {
  class Tema {
    static colores = ['azul', 'rojo'];
    static principal;
    static { Tema.principal = Tema.colores[0]; }
  }
  assert.equal(Tema.principal, 'azul');
});

test('at acepta posiciones negativas', () => {
  assert.equal([1, 2, 3].at(-1), 3);
  assert.equal('hola'.at(-1), 'a');
});

test('Object.hasOwn', () => {
  const sinPrototipo = Object.create(null);
  sinPrototipo.nombre = 'Ivan'; // No tiene el método hasOwnProperty.
  assert.equal(Object.hasOwn(sinPrototipo, 'nombre'), true);
});

test('un error puede guardar la causa que lo originó', () => {
  const causa = new Error('sin conexión');
  assert.equal(new Error('No se pudo guardar', { cause: causa }).cause, causa);
});
