# ECMAScript, versión por versión

Qué trajo cada versión de JavaScript, de **ES6 (2015)** a **ES2025**, con ejemplos cortos que se ejecutan. Cada ejemplo es una prueba: si el lenguaje no se comporta como dice el texto, falla. Sin dependencias.

```bash
git clone https://github.com/IFEE09/ecmascript6-.git
cd ecmascript6-
npm test                        # todos los ejemplos (Node 24 o mayor)
node --test src/es11.test.js    # una sola versión
```

## Contenido

| Versión | Año | Novedades | Ejemplos |
|---|---|---|---|
| ES6 | 2015 | `let` y `const`, parámetros por defecto, plantillas de texto, desestructuración, spread y rest, funciones flecha, clases, módulos, promesas, `Map` y `Set`, generadores | [es6](src/es6.test.js) |
| ES7 | 2016 | `includes`, operador `**` | [es7](src/es7.test.js) |
| ES8 | 2017 | `async`/`await`, `Object.entries` y `values`, `padStart` y `padEnd`, coma final en funciones | [es8](src/es8.test.js) |
| ES9 | 2018 | Rest y spread en objetos, `finally`, grupos con nombre en regex, `for await` | [es9](src/es9.test.js) |
| ES10 | 2019 | `flat` y `flatMap`, `trimStart` y `trimEnd`, `catch` sin parámetro, `Object.fromEntries`, `description` en símbolos | [es10](src/es10.test.js) |
| ES11 | 2020 | `??`, `?.`, `BigInt`, `import()`, `Promise.allSettled`, `globalThis` | [es11](src/es11.test.js) |
| ES12 | 2021 | `replaceAll`, `Promise.any`, `??=` `\|\|=` `&&=`, separadores numéricos, `WeakRef` | [es12](src/es12.test.js) |
| ES13 | 2022 | Campos y métodos privados `#`, bloques estáticos, `await` superior, `at`, `Object.hasOwn`, causa en errores | [es13](src/es13.test.js) |
| ES14 | 2023 | `toSorted`, `toReversed`, `toSpliced`, `with`, `findLast` | [es14](src/es14.test.js) |
| ES15 | 2024 | `Object.groupBy`, `Promise.withResolvers`, bandera `v` en regex | [es15](src/es15.test.js) |
| ES16 | 2025 | Métodos de iteradores, operaciones de `Set`, `Promise.try`, `RegExp.escape`, importar JSON | [es16](src/es16.test.js) |

## Cómo leer un ejemplo

```js
test('?? solo reemplaza null y undefined; || también 0 y \'\'', () => {
  assert.equal(null ?? 'respaldo', 'respaldo');
  assert.equal(0 ?? 10, 0);
  assert.equal(0 || 10, 10);
});
```

El título dice la regla y cada `assert` la demuestra. Cambia un valor, corre `npm test` y mira qué pasa: es la forma más rápida de comprobar si la entendiste.

## Referencias

- [Especificación ECMAScript](https://tc39.es/ecma262/)
- [Propuestas terminadas del TC39](https://github.com/tc39/proposals/blob/main/finished-proposals.md)
- [MDN: referencia de JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference)
