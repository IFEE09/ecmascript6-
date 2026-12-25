import assert from 'node:assert/strict';
import { test } from 'node:test';
import descripcion, { saludar } from './modulos/saludo.js';

test('let y const viven solo dentro de su bloque', () => {
  const lugar = 'afuera';
  {
    const lugar = 'adentro';
    assert.equal(lugar, 'adentro');
  }
  assert.equal(lugar, 'afuera');
});

test('const impide reasignar, pero el contenido del objeto sí puede cambiar', () => {
  const persona = { nombre: 'Ivan' };
  persona.nombre = 'Farid';
  assert.equal(persona.nombre, 'Farid');
  assert.throws(() => { persona = {}; }, TypeError);
});

test('parámetros por defecto: solo se usan cuando falta el valor', () => {
  // Antes: nombre = nombre || 'Ivan', que también reemplazaba 0 y ''.
  const presentar = (nombre = 'Ivan', edad = 29) => `${nombre}, ${edad}`;
  assert.equal(presentar(), 'Ivan, 29');
  assert.equal(presentar('Farid', 0), 'Farid, 0');
});

test('plantillas de texto: interpolación y varias líneas', () => {
  const nombre = 'Farid';
  assert.equal(`Hola, ${nombre}
¿cómo estás?`, 'Hola, Farid\n¿cómo estás?');
});

test('desestructuración de objetos y arreglos', () => {
  const { nombre, direccion: { ciudad }, pais = 'MX' } = { nombre: 'Ivan', direccion: { ciudad: 'Mérida' } };
  assert.deepEqual([nombre, ciudad, pais], ['Ivan', 'Mérida', 'MX']);

  let [a, b] = [1, 2];
  [a, b] = [b, a]; // Intercambio sin variable temporal.
  assert.deepEqual([a, b], [2, 1]);
});

test('spread expande y rest agrupa', () => {
  const equipo = [...['Ivan', 'Farid'], ...['Ivana', 'Juliana']];
  assert.equal(equipo.length, 4);

  const sumar = (...numeros) => numeros.reduce((total, numero) => total + numero, 0);
  assert.equal(sumar(1, 2, 3), 6);
});

test('las funciones flecha conservan el this de donde se crean', () => {
  const contador = {
    total: 0,
    sumar(veces) {
      Array.from({ length: veces }).forEach(() => { this.total += 1; });
    },
  };
  contador.sumar(3);
  assert.equal(contador.total, 3);
});

test('objetos literales: propiedades cortas, métodos y claves calculadas', () => {
  const nombre = 'Ivan';
  const clave = 'edad';
  assert.deepEqual({ nombre, [clave]: 29 }, { nombre: 'Ivan', edad: 29 });
});

test('clases y herencia', () => {
  class Persona {
    constructor(nombre) { this.nombre = nombre; }
    saludar() { return `Soy ${this.nombre}`; }
  }
  class Desarrollador extends Persona {
    saludar() { return `${super.saludar()} y programo`; }
  }
  assert.equal(new Desarrollador('Farid').saludar(), 'Soy Farid y programo');
});

test('módulos: exportación por nombre y por defecto', () => {
  assert.equal(saludar('Ana'), '¡Hola, Ana!');
  assert.equal(descripcion, 'módulo de saludos');
});

test('promesas: un valor que llega después', async () => {
  const dividir = (a, b) => new Promise((resolver, rechazar) => {
    if (b === 0) rechazar(new RangeError('No se puede dividir entre cero'));
    else resolver(a / b);
  });
  assert.equal(await dividir(10, 2), 5);
  await assert.rejects(dividir(1, 0), RangeError);
});

test('Map acepta claves de cualquier tipo y Set no repite valores', () => {
  const clave = { id: 1 };
  assert.equal(new Map([[clave, 'valor']]).get(clave), 'valor');
  assert.deepEqual([...new Set([1, 1, 2, 3, 3])], [1, 2, 3]);
});

test('generadores: valores que se piden de uno en uno', () => {
  function* pares() {
    let numero = 0;
    while (true) yield numero += 2;
  }
  const serie = pares();
  assert.deepEqual([serie.next().value, serie.next().value], [2, 4]);
});
