# mi-app · Primeros pasos con React

> **Clase:** del 7 al 28 de octubre de 2026 (Unidad 3), fecha aproximada según la guía docente y el ritmo de las misiones. Los ejercicios 1.1 y el aplausómetro se hicieron en esas clases; 1.2, 1.3, el reto jefe, el contador y los tests de la U7 se completaron el 16 de diciembre de 2026.

Proyecto de **React + Vite** para los ejercicios de la unidad de React (cuaderno 3).

## Ejercicios

### 1.1 · La tripulación

Fichas de la tripulación de una nave con el componente `FichaTripulante`.

- **Props:** `nombre`, `rol` y `especie`. Si no se pasa `especie`, vale `"humana"` por defecto.
- **Qué devuelve:** un `<article>` con el nombre como título y dos líneas de texto (rol y especie).
- **Dónde se usa:** `App` renderiza cuatro tripulantes, y dos de ellos no reciben `especie`, así que se ve «humana».

```jsx
function FichaTripulante({ nombre, rol, especie = "humana" }) { … }
```

El valor por defecto es el de JavaScript al desestructurar: solo se usa cuando la prop llega como `undefined`.

**Estilos:** cada ficha es un panel con la esquina superior derecha recortada (`clip-path`). Las fichas se colocan en una cuadrícula que se adapta al ancho de la pantalla (`grid` con `auto-fill`). Los colores son variables CSS y cambian solos en modo oscuro (`prefers-color-scheme`).

### 1.2 · Estado de la esclusa

`Esclusa` recibe `abierta` y `avisos`: el estado se pinta con un ternario y el aviso solo con `avisos > 0 &&`, así que sin avisos no sale ni el párrafo ni un `0` suelto. `App` pinta las tres del enunciado.

### 1.3 · Ranking de la sala arcade

`Ranking` recibe el array (en `rankingDatos.js`) y pinta un `<ol>` con `map` y `key={fila.id}`; los que superan 8000 llevan 🏅.

### Reto jefe · Memoria Cósmica 🧠

Juego de parejas en `src/reto/`:

- `logica.js`: `crearMazo`, `crearEstadoInicial` y un `reducer` puro (`destapar`, `resolverTurno`, `tic`, `reiniciar`). «Boca arriba», la victoria y el tablero bloqueado son datos derivados.
- `Juego.jsx`: `useReducer`, un efecto que resuelve el turno a los 800 ms y otro con el cronómetro, los dos con limpieza.
- `Tablero.jsx`, `Carta.jsx` (solo props y evento) y `Marcador.jsx`.
- Retos: niveles 4×3, 4×4 y 6×4, récord por nivel en `localStorage` y guardar la puntuación con `useActionState` («Guardando…»).

### Contador (U3, probado en la U7)

`Contador` suma 1 o 3 con la función actualizadora `(c) => c + 1`. Su test comprueba que «+3» sube exactamente 3 y que la versión con el bug de la instantánea (`cuenta + 1` tres veces) falla.

### Tests de la Unidad 7

Vitest + Testing Library (`npm test` en modo watch, `npm run test:run` una vez, `npm run coverage`):

| Ejercicio | Ficheros |
|-----------|----------|
| 1 · Primera suite | `src/testing/bisiesto.js` y su test (2024, 1900, 2000 y 2023) |
| 2 · Cazadora de límites | `src/testing/mediana.js` y su test (casos límite escritos antes de implementar) |
| 3 · toBe o no toBe | `src/testing/agrupar.js` y su test (predicción y referencia frente a valor) |
| 4 · El espía | `src/testing/reintentar.js` y su test con `vi.fn()` |
| 5 · Contra el reloj | `src/testing/debounce.js` y su test con temporizadores falsos |
| 6 · El contador | `src/components/Contador.test.jsx` |
| 7 · Lista de tareas | `src/misiones/habitos/AppHabitos.test.jsx` (la Forja de hábitos: añadir, completar y borrar por rol) |

### Componentes de clase

- `Boton`: un botón simple.
- `Saludo`: recibe `nombre` y `apellido` por props.

Están en `components/`, pero ahora mismo `App` no los usa.

## Cómo arrancarlo

```bash
cd trabajo-de-clase/mi-app
npm install
npm run dev
```

Después se abre la dirección que muestra Vite (normalmente http://localhost:5173).

## Estructura

```
mi-app/
├── index.html                    carga la fuente Chakra Petch
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx                  monta <App /> en #root
    ├── index.css                 variables de color (claro/oscuro) y estilos base
    ├── App.jsx                   renderiza las fichas de la tripulación
    ├── App.css                   título y cuadrícula de fichas
    └── components/
        ├── fichaTripulante.jsx   ejercicio 1.1
        ├── fichaTripulante.css   estilos de la ficha
        ├── button.jsx            Boton
        ├── saludo.jsx            Saludo
        ├── Esclusa.jsx           ejercicio 1.2
        ├── Ranking.jsx           ejercicio 1.3 (datos en rankingDatos.js)
        └── …
    ├── misiones/                 M1 Trivial, M2 Hábitos y M3 Videoclub
    └── reto/                     reto jefe Memoria Cósmica
```

## Uso de IA

He usado Claude Code (Anthropic) en el ejercicio 1.1. Le pasé el enunciado y generó el componente `FichaTripulante`, los cambios en `App.jsx` y todos los estilos CSS. Después revisé el código y lo probé en el navegador.

Los ejercicios 1.2 y 1.3, el contador, el reto jefe Memoria Cósmica y los tests de la U7 (`src/testing/`, `Contador.test.jsx` y `AppHabitos.test.jsx`) también se hicieron con Claude Code a partir de las diapositivas, y se comprobaron con `npm run build`, oxlint, `npm run test:run` y en el navegador.
