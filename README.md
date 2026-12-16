# WEB-1 · Web Development I, the Client

Prácticas de la asignatura **Web Development I** (U-tad).

El repositorio tiene dos carpetas principales:

- **[misiones/](misiones/)**: las misiones, es decir, las entregas evaluadas y el ejercicio del oráculo.
- **[trabajo-de-clase/](trabajo-de-clase/)**: los ejercicios que se hacen en clase.

Cada proyecto está en su propia carpeta, con su código y su propio README.

## Misiones

| Misión | Carpeta | Descripción |
|--------|---------|-------------|
| 🔮 El oráculo de los números | [misiones/mision1/](misiones/mision1/) · [README](misiones/mision1/README.md) | Ejercicio de la Unidad 1: adivinar un número del 1 al 100 en 7 intentos. |
| ⚔️ M1 · El Despertar del DOM | [misiones/despertarDelDOM/](misiones/despertarDelDOM/) · [README](misiones/despertarDelDOM/README.md) | **Entrega de la M1.** *Memoria Arcana*: juego de memoria de cartas en JavaScript puro, con dificultad, temporizador, rachas, hechizo de revelación, récord y modo nocturno con la tecla **N**. |
| 🔴 M2 · Async Odyssey | [misiones/async_odyssey/](misiones/async_odyssey/) · [README](misiones/async_odyssey/README.md) | **Entrega de la M2.** *Pokédex* con la PokeAPI: regiones, búsqueda por nombre o número, filtro por tipo y ficha de cada Pokémon. Usa `fetch` + `async/await`, módulos ES (api, lógica, render y main), estados de carga y error, colores por tipo y caché en `localStorage`. Proyecto Vite. |
| ⚛️ M3 · Reactor Core | [misiones/ReactCore/](misiones/ReactCore/) · [README](misiones/ReactCore/README.md) | **Entrega de la M3.** La Pokédex de la M2 reconstruida en React 19: componentes con props, estado mínimo y derivado, `useEffect` con limpieza, listas con `key` estable y dos hooks propios (`useFetch` y `useLocalStorage`). Novedad: *Mi equipo* de 6 Pokémon que se guarda al recargar. |
| 🎮 M4 · Full Contact Forms | [misiones/FullContactForms/](misiones/FullContactForms/) · [README](misiones/FullContactForms/README.md) | **Entrega de la M4.** Inscripción de equipos al torneo de esports de la U-tad: formulario accesible con React Hook Form y un esquema Zod (refinamientos y mensajes propios), lista de inscritos con TanStack Query (`useQuery` por juego, `useMutation` para inscribir y dar de baja, con invalidación) contra un API de json-server. Bonus: la respuesta del API se valida con `safeParse` y descarta un equipo corrupto. |
| 🚦 M5 · Pixel Perfect | [misiones/PixelPerfect/](misiones/PixelPerfect/) · [README](misiones/PixelPerfect/README.md) | **Entrega de la M5.** Landing page de AforoYa (aforo de gimnasios en directo con un semáforo) maquetada con Tailwind CSS v4: configuración CSS-first con `@theme` y tokens propios, mobile-first (360, 768 y 1280 px), Flex y Grid, modo oscuro con `dark:` y botón. Bonus: animación de entrada con `@keyframes` registrada en `@theme`. |
| 🏁 M6 · Boss Final: Next.js | [misiones/BossFinal/](misiones/BossFinal/) · [README](misiones/BossFinal/README.md) · [en producción](https://m6-gilt.vercel.app) | **Entrega de la M6.** AforoYa en directo con Next.js 16 (App Router): layout anidado con el barrio, ruta dinámica `/gimnasios/[slug]` con `loading`, `error` y 404, Server Components que leen el aforo en el servidor y el tiempo de Open-Meteo con `revalidate`, un API propio para los tornos (`GET` y `POST` con 201, 400, 404, 409 y 503) consumido por el panel en vivo, y un formulario con Server Action y Zod. Puntos extra U7: 80 tests con Vitest y React Testing Library. |

## Trabajo de clase

| Proyecto | Clase (aprox.) | Carpeta | Descripción |
|----------|----------------|---------|-------------|
| 🟨 Unidad 1 · JavaScript | 16 y 23 sep | [trabajo-de-clase/unidad1/](trabajo-de-clase/unidad1/) · [README](trabajo-de-clase/unidad1/README.md) | Ejercicios del cuaderno 1 en JavaScript puro: los cuatro «Ahora tú» (coerción, entradas, precio justo y cuenta atrás), la forja de claves, la tarjeta holográfica y el reto jefe Caza al bug. |
| 🟧 Unidad 2 · JavaScript avanzado | 30 sep y 7 oct | [trabajo-de-clase/unidad2/](trabajo-de-clase/unidad2/) · [README](trabajo-de-clase/unidad2/README.md) | Ejercicios del cuaderno 2: inmutabilidad, desestructuración, `Map`/`Set` y event loop; Aurora FM, la Pokédex de campo asíncrona, la migración a TypeScript y el reto jefe Atlas multiverso (Vite + TS). |
| ⚛️ mi-app · Primeros pasos con React | 7 a 28 oct (U3) | [trabajo-de-clase/mi-app/](trabajo-de-clase/mi-app/) · [README](trabajo-de-clase/mi-app/README.md) | Proyecto de React + Vite para los ejercicios del cuaderno 3. **1.1 La tripulación**, **1.2 Esclusa**, **1.3 Ranking**, el aplausómetro, las misiones Trivial, Hábitos y Videoclub, y el reto jefe **Memoria Cósmica** (`useReducer`), en un menú. |
| 🟦 Unidad 4 · Formularios y HTTP | 4 y 11 nov | [trabajo-de-clase/unidad4/](trabajo-de-clase/unidad4/) · [README](trabajo-de-clase/unidad4/README.md) | Ejercicios del cuaderno 4: Zod, React Hook Form, `fetch` con `respuesta.ok`, las misiones HackU-tad, TiendaLab y Ágora (TanStack Query) y el reto jefe Mission Control con json-server. |
| 🟪 Unidad 5 · Tailwind CSS | 18 y 25 nov | [trabajo-de-clase/unidad5/](trabajo-de-clase/unidad5/) · [README](trabajo-de-clase/unidad5/README.md) | Ejercicios del cuaderno 5 con Tailwind v4: el botón, el traductor, la tarjeta y la alerta; la landing Lumen, la galería DevFolio, la librería Aurora UI y el reto jefe PulseBoard. |
| ⬛ Unidad 6 · Next.js | 2 y 9 dic | [trabajo-de-clase/unidad6/cuaderno6/](trabajo-de-clase/unidad6/cuaderno6/) · [README](trabajo-de-clase/unidad6/cuaderno6/README.md) | Ejercicios del cuaderno 6 en un proyecto Next.js 16: rutas, layouts, rutas dinámicas y `loading.tsx`; Operación Portfolio, el bazar galáctico, el libro de visitas (Server Action y Route Handler) y el reto jefe La Gaceta. |
| 🧪 Unidad 7 · Testing | 9 dic | [trabajo-de-clase/unidad7/](trabajo-de-clase/unidad7/README.md) | Ejercicios 1-9 de Vitest y Testing Library sobre mi-app (U3) y el proyecto de la U4, y el reto de la regresión documentada en Mission Control. |

La columna «Clase» indica cuándo se vio cada unidad (fecha aproximada, según la guía docente y las fechas de las misiones). Los ejercicios que faltaban se subieron a GitHub el 16 de diciembre de 2026, aunque estuvieran la mayoria hecha de antes hasta hoy no nos dimos cuenta que no se estaban subiendo.

## Estructura

```
WEB-1/
├── README.md                 este índice
├── misiones/
│   ├── mision1/              El oráculo de los números
│   │   ├── index.html
│   │   ├── index.css
│   │   ├── index.js
│   │   └── README.md
│   ├── despertarDelDOM/      M1 · El Despertar del DOM (Memoria Arcana)
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── app.js
│   │   └── README.md
│   ├── async_odyssey/        M2 · Async Odyssey (Pokédex con la PokeAPI, Vite)
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── main.js           une los módulos
│   │   ├── api.js            peticiones, errores y caché
│   │   ├── logica.js         transformación de los datos
│   │   ├── render.js         DOM y estados
│   │   ├── package.json
│   │   └── README.md
│   ├── ReactCore/            M3 · Reactor Core (la Pokédex en React 19, Vite)
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── src/
│   │   │   ├── App.jsx       estado compartido y valores derivados
│   │   │   ├── components/   Ficha, Equipo, Mandos, ListaPokemon, TarjetaPokemon…
│   │   │   ├── hooks/        useFetch y useLocalStorage
│   │   │   └── datos/        PokeAPI, caché y transformación (sin React)
│   │   └── README.md
│   ├── FullContactForms/     M4 · Full Contact Forms (torneo U-tad: RHF + Zod + TanStack Query)
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── db.json           datos del API (json-server)
│   │   ├── src/
│   │   │   ├── components/   FormularioInscripcion, Campo, ListaEquipos, TarjetaEquipo…
│   │   │   ├── hooks/        useEquipos: useQuery y useMutation
│   │   │   └── datos/        esquemas Zod, servicios del API y catálogo de juegos
│   │   └── README.md
│   └── BossFinal/            M6 · Boss Final (AforoYa en directo, Next.js 16)
│       ├── package.json
│       ├── next.config.ts
│       ├── vitest.config.mts
│       ├── src/
│       │   ├── app/          rutas: /, /gimnasios, /gimnasios/[slug], /demo y el API en api/
│       │   ├── components/   PanelEnVivo, FormularioDemo, SemaforoGrande, CurvaDelDia…
│       │   └── lib/          semáforo, catálogo, almacén en memoria, tiempo y esquema Zod
│       └── README.md
└── trabajo-de-clase/
    ├── unidad1/              ejercicios del cuaderno 1 (JavaScript puro)
    ├── unidad2/              ejercicios del cuaderno 2 (Node, módulos, Vite + TypeScript)
    ├── unidad4/              ejercicios del cuaderno 4 (RHF, Zod, TanStack Query)
    ├── unidad5/              ejercicios del cuaderno 5 (Tailwind CSS v4)
    ├── unidad6/cuaderno6/    ejercicios del cuaderno 6 (Next.js 16)
    ├── unidad7/              índice de los tests de la U7 (viven en mi-app y unidad4)
    └── mi-app/               React + Vite (ejercicios del cuaderno 3)
        ├── index.html
        ├── package.json
        ├── src/
        │   ├── App.jsx
        │   └── components/   FichaTripulante, Boton, Saludo
        └── README.md
```

## Cómo probar cada proyecto

- **En JavaScript puro** (`misiones/mision1/`, `misiones/despertarDelDOM/`): abre el `index.html` de la carpeta en el navegador (o con Live Server). No hace falta instalar nada.
- **Con Vite** (`misiones/async_odyssey/`, `misiones/ReactCore/`, `misiones/FullContactForms/`, `trabajo-de-clase/mi-app/`): necesitan Node.js. Se arrancan entrando en su carpeta:

  ```bash
  cd misiones/async_odyssey
  npm install
  npm run dev
  ```

  Para los demás es igual, con `cd misiones/ReactCore` o `cd trabajo-de-clase/mi-app`.

  La M4 (`misiones/FullContactForms/`) necesita además su API: `npm run api` en otra terminal antes de `npm run dev`.

- **Con Next.js** (`misiones/BossFinal/`): igual, con `cd misiones/BossFinal`, `npm install` y `npm run dev`, pero se abre en http://localhost:3000. Los tests se pasan con `npm run test:run`.
