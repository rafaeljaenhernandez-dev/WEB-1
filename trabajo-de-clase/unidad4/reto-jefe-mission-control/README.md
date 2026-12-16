# Reto jefe U4 · Mission Control 🛰️

Gestor de tareas de la asociación de estudiantes: listado, crear, borrar y completar, con React Hook Form + Zod y TanStack Query contra `json-server`.

## Cómo arrancarlo

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:4000
npm run api            # json-server en el puerto 4000 (persiste en db.json)
npm run dev            # en otra terminal
```

## Qué cubre

- `services/tareas.js`: toda la red. Comprueba `respuesta.ok`, valida cada respuesta con Zod y lanza `ErrorApi` con tipo `red`, `http` o `datos`, así el usuario ve un mensaje distinto en cada caso.
- `schemas/tarea.js`: los mismos campos sirven para el formulario (`esquemaFormularioTarea`) y para las respuestas (`esquemaTarea`, con `id` de texto porque json-server 1.x genera ids como `"krt-oj7l-tE"`).
- `ListaTareas.jsx`: `useQuery(["tareas"])` con `isPending`, `isError` e `isFetching` diferenciados, `staleTime` razonado, filtro por estado y contador derivado de `data`.
- `TarjetaTarea.jsx`: borrar (DELETE) y completar o cambiar de estado (PATCH), cada mutación invalida `["tareas"]` y enseña su `isPending` e `isError`.
- `FormularioTarea.jsx`: `zodResolver`, `z.enum` para el estado, `z.coerce` para la prioridad y `reset()` tras crear.
- Retos: filtro por estado, contador derivado y `ErrorBoundary`.
- `VITE_API_URL` en `.env` (fuera de git) y documentado en `.env.example`.

## Tests (Unidad 7)

```bash
npm run test:run   # 21 tests en verde
npm run coverage   # con --coverage
```

- `src/schemas/tarea.test.js`: topes del dominio (título de 3/4 y 80/81 caracteres, prioridad 0/1/3/4, decimales, estados) y el id de texto de json-server.
- `src/services/tareas.test.js`: errores de red, HTTP y datos distinguibles, y que crear y completar mandan el POST y el PATCH correctos a `VITE_API_URL`.
- `src/components/ListaTareas.test.jsx`: por rol y con user-event. Carga → datos, error del servidor, error de red (`role="alert"`), filtro por estado y completar una tarea (PATCH y nueva petición de la lista por la invalidación).
- `fetch` se simula con `vi.stubGlobal` y se restaura en `afterEach`. Los tests ejecutan de verdad `services/` y los esquemas.

### Regresión documentada: una tarea rara tumbaba toda la lista

**El bug.** `esquemaTarea`, que valida las respuestas del servidor, reutilizaba las reglas del formulario: título de 4 o más caracteres y responsable de 2 o más. Si alguien creaba una tarea por otra vía (curl, otra app, editando `db.json`) con un responsable «X», `obtenerTareas` lanzaba `ErrorApi("datos")` y la lista entera desaparecía tras «El servidor devolvió datos con un formato inesperado». Pasó de verdad al probar el reto: una tarea creada con curl dejó la app sin lista.

**El test.** `src/services/tareas.regresion.test.js` simula una respuesta con una tarea correcta y otra con título «Pan» y responsable «X», y espera que `obtenerTareas()` devuelva las dos. Antes del arreglo estaba en rojo (salida completa en [docs/regresion-rojo.txt](docs/regresion-rojo.txt)):

```
× una tarea con responsable «X» y título «Pan» no tumba la lista
AssertionError: promise rejected "ErrorApi: El servidor devolvió datos con … { tipo: '…' }" instead of resolving
Caused by: ErrorApi: El servidor devolvió datos con un formato inesperado.
```

No podía pasar antes porque la validación de la respuesta usaba `.min(4)` y `.min(2)`, y una sola tarea que no las cumpliera hacía fallar el `parse` de todo el array.

**El arreglo.** En `src/schemas/tarea.js` el esquema de las respuestas comprueba la forma (tipos, estado entre los tres posibles, prioridad entera de 1 a 3) y las longitudes mínimas se quedan solo en el formulario. `estado` y `prioridad` siguen compartidos entre los dos esquemas. El test pasó a verde y se queda en la suite.

**Cobertura** (`npm run coverage`): 90 % de líneas en lo que cargan los tests. Queda sin cubrir el botón de borrar y el de pasar de estado en `TarjetaTarea.jsx` (líneas 29-35) y la rama de un error que no es de Zod en `validar` (`tareas.js`). `FormularioTarea.jsx` no aparece porque ningún test lo importa: sería el siguiente test que escribiría (enviar vacío, prioridad 0 y creación con `reset`).

## Uso de IA

Hecho con Claude Code a partir de las diapositivas de los retos de la U4 y la U7. Se comprobó con `npm run build`, oxlint, la suite de Vitest y en el navegador contra json-server. En los tests, la IA escribió el código a partir de la lista de casos de cada fichero; el bug de la regresión salió de una prueba real con curl.
