# Unidad 4 · Ejercicios de clase (cuaderno 4)

> **Clase:** 4 y 11 de noviembre de 2026, fecha aproximada según la guía docente y el ritmo de las misiones. Los ejercicios se completaron el 16 de diciembre de 2026.

Ejercicios de las diapositivas de la **Unidad 4: Formularios y peticiones HTTP**. Los «Ahora tú» y las tres misiones están en una sola app con menú ([ejercicios/](ejercicios/)); el reto jefe es un proyecto aparte.

| Ejercicio | Dónde | Qué hace |
|-----------|-------|----------|
| 1.1 Zod en el laboratorio | [ejercicios/src/nivel1/laboratorio.js](ejercicios/src/nivel1/laboratorio.js) · `npm run laboratorio` | `parse`, `z.coerce` y `safeParse` con sus `issues`, y cuándo usar cada uno. |
| 1.2 Tu primer formulario con register | [ejercicios/src/nivel1/Newsletter.jsx](ejercicios/src/nivel1/Newsletter.jsx) | RHF sin Zod: `required`, `minLength`, `pattern`, `isSubmitting` y la prueba de que teclear no re-renderiza. |
| 1.3 Fetch a prueba de balas y 1.4 Autopsia en DevTools | [ejercicios/src/nivel1/](ejercicios/src/nivel1/) | `obtenerUsuario` con `respuesta.ok` y las notas de Network de la petición correcta y del 404. |
| Misión 1 · HackU-tad 2026 📋 | [ejercicios/src/mision1-hackutad/](ejercicios/src/mision1-hackutad/) | RHF + Zod con validación cruzada (`refine` con `path`), checkboxes múltiples, `reset` y retos de talla y contador con `watch`. |
| Misión 2 · TiendaLab 🗺️ | [ejercicios/src/mision2-tiendalab/](ejercicios/src/mision2-tiendalab/) | TanStack Query con dummyjson: listado, detalle, búsqueda sin `useEffect`, dedupe, URL rota, `staleTime` y debounce. |
| Misión 3 · Ágora 🔄 | [ejercicios/src/mision3-agora/](ejercicios/src/mision3-agora/) | `useMutation` para publicar y borrar, invalidación y respuestas validadas con Zod. |
| Reto jefe · Mission Control 👑 | [reto-jefe-mission-control/](reto-jefe-mission-control/) | Gestor de tareas con json-server, capa `services/`, esquemas compartidos, `.env` y `ErrorBoundary`. Ver su README. |

Desde la U7, el proyecto `ejercicios/` tiene Vitest con los tests de Ágora (ejercicio 8, red simulada) y de HackU-tad (ejercicio 9, formulario), y Mission Control tiene su suite con la regresión documentada. Se ejecutan con `npm run test:run`.

```bash
cd ejercicios
npm install
npm run dev
```

## Uso de IA

Hechos con Claude Code a partir de las diapositivas de la unidad. Se comprobaron con `npm run build`, oxlint y en el navegador: los errores del formulario vacío, el listado y la búsqueda de TiendaLab, la URL rota, la publicación en Ágora y el CRUD de Mission Control contra json-server.
