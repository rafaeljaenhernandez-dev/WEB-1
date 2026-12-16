# Unidad 7 · Ejercicios de clase (testing)

> **Clase:** 9 de diciembre de 2026, fecha aproximada según la guía docente y el ritmo de las misiones. Los ejercicios se completaron el 16 de diciembre de 2026.

Los ejercicios de la **Unidad 7: Testing** se hacen sobre los proyectos de unidades anteriores, como piden las diapositivas («el de la U3 sirve», «tu aplicación de la U4»). Por eso no hay código en esta carpeta: este README dice dónde está cada uno.

| Ejercicio | Dónde | Qué prueba |
|-----------|-------|------------|
| 1 · Primera suite | [mi-app/src/testing/bisiesto.test.js](../mi-app/src/testing/bisiesto.test.js) | Vitest en mi-app y `esBisiesto` con 2024, 1900, 2000 y 2023. |
| 2 · Cazadora de límites | [mi-app/src/testing/mediana.test.js](../mi-app/src/testing/mediana.test.js) | Casos límite de `mediana` escritos antes de implementar. |
| 3 · toBe o no toBe | [mi-app/src/testing/agrupar.test.js](../mi-app/src/testing/agrupar.test.js) | `toBe` frente a `toEqual` con la predicción escrita. |
| 4 · El espía | [mi-app/src/testing/reintentar.test.js](../mi-app/src/testing/reintentar.test.js) | `reintentar` con `vi.fn()` y `mockImplementationOnce`. |
| 5 · Contra el reloj | [mi-app/src/testing/debounce.test.js](../mi-app/src/testing/debounce.test.js) | `debounce` con temporizadores falsos. |
| 6 · El contador | [mi-app/src/components/Contador.test.jsx](../mi-app/src/components/Contador.test.jsx) | Contador con «+3» por rol y user-event, y el bug de la instantánea cazado. |
| 7 · Lista de tareas | [mi-app/src/misiones/habitos/AppHabitos.test.jsx](../mi-app/src/misiones/habitos/AppHabitos.test.jsx) | La Forja de hábitos de la U3: añadir, completar y borrar, sin `data-testid`. |
| 8 · Red simulada | [unidad4/ejercicios/src/mision3-agora/Agora.test.jsx](../unidad4/ejercicios/src/mision3-agora/Agora.test.jsx) | El muro de Ágora: carga y datos, error del servidor y error de red, con la cobertura comentada. |
| 9 · El formulario a examen | [unidad4/ejercicios/src/mision1-hackutad/Inscripcion.test.jsx](../unidad4/ejercicios/src/mision1-hackutad/Inscripcion.test.jsx) | La inscripción HackU-tad (RHF + Zod) con `getByLabelText` y un callback espía. |
| Reto · La regresión documentada 🐛 | [unidad4/reto-jefe-mission-control/](../unidad4/reto-jefe-mission-control/) | Bug real de Mission Control (una tarea con un responsable de una letra tumbaba la lista), test en rojo, arreglo y suite completa. Explicado en su README. |

```bash
cd ../mi-app && npm run test:run
cd ../unidad4/ejercicios && npm run test:run
cd ../reto-jefe-mission-control && npm run test:run
```

## Uso de IA

Hechos con Claude Code a partir de las diapositivas de la unidad. Cada suite se ejecutó con `vitest run` en verde, y el test de regresión se vio en rojo antes del arreglo.
