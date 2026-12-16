# Unidad 2 · Ejercicios de clase (cuaderno 2)

> **Clase:** 30 de septiembre y 7 de octubre de 2026, fecha aproximada según la guía docente y el ritmo de las misiones. Los ejercicios se completaron el 16 de diciembre de 2026.

Ejercicios de las diapositivas de la **Unidad 2 — JavaScript avanzado y herramientas del frontend**: los «Ahora tú» del nivel 1, las tres misiones y el reto jefe.

| Ejercicio | Carpeta | Cómo se prueba | Qué hace |
|-----------|---------|----------------|----------|
| 1.1 El podio inmutable | [1.1-podio-inmutable/](1.1-podio-inmutable/) | `node podio.js` | Podio sin duplicados con `Set` y `toSorted`, y la más baja cambiada por 500 con `with`, sin tocar el original. |
| 1.2 Desempaquetando la API | [1.2-desempaquetando-la-api/](1.2-desempaquetando-la-api/) | `node desempaquetar.js` | Una sola desestructuración anidada con renombrado, valor por defecto y rest. |
| 1.3 Recuento electoral | [1.3-recuento-electoral/](1.3-recuento-electoral/) | `node escrutinio.js` | `escrutinio(votos)` con `Set`, un `Map` de recuento y la ganadora. |
| 1.4 El oráculo del event loop | [1.4-oraculo-del-event-loop/](1.4-oraculo-del-event-loop/) | `node event-loop.js` | Predicción `A F C D B E` explicada por colas. |
| Misión 1 · Aurora FM 📻 | [mision1-aurora-fm/](mision1-aurora-fm/) | Live Server en `index.html` | Módulo de playlist inmutable (`reduce`, `toSorted`, `Object.groupBy`, `structuredClone`, `localStorage` con `try/catch`) y retos `deshacer` y `buscar`. |
| Misión 2 · Pokédex de campo 🎓 | [mision2-pokedex-de-campo/](mision2-pokedex-de-campo/) | `npm run demo` | `fetch` contra la PokéAPI con `ErrorPokedex`, `Promise.all`/`allSettled`/`race` y retos: caché en `Map`, `Promise.any` y `AbortController`. |
| Misión 3 · Operación TypeScript 🛡️ | [mision3-operacion-typescript/](mision3-operacion-typescript/) | `npm install` y `npm run dev` | Aurora FM en Vite + TypeScript: `interface Cancion`, `CampoOrden`, genérico `ultima<T>`, los tres errores provocados (en `main.ts`) y retos `Partial<Record>` y `Resultado<T>`. Sin `any`. |
| Reto jefe · Atlas multiverso 👑 | [reto-jefe-atlas-multiverso/](reto-jefe-atlas-multiverso/) | `npm install` y `npm run dev` | SPA con la Rick and Morty API: `ClienteApi` con caché en `Map` y timeout, errores en pantalla, favoritos persistentes, estadísticas por especie y retos: paginación, `pushState` e `import()` dinámico. |

## Uso de IA

Hechos con Claude Code a partir de las diapositivas de la unidad. Se comprobaron ejecutándolos: los de Node con su salida, la Pokédex contra la API real y los proyectos de Vite con `npm run build` y en el navegador.
