// Test de regresión del bug «una tarea rara tumba toda la lista».
//
// El bug: esquemaTarea (respuestas del servidor) reutilizaba las reglas del
// formulario (título de 4+ letras, responsable de 2+). Si alguien crea una
// tarea por otra vía (json-server, otra app, curl) con un responsable «X» o un
// título «Pan», obtenerTareas lanza ErrorApi("datos") y la lista ENTERA
// desaparece tras «El servidor devolvió datos con un formato inesperado».
// Me pasó de verdad al probar el reto con una tarea creada por curl.
import { afterEach, describe, expect, it, vi } from "vitest";
import { obtenerTareas } from "./tareas.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("regresión · tareas que no cumplen las reglas del formulario", () => {
  it("una tarea con responsable «X» y título «Pan» no tumba la lista", async () => {
    const tareas = [
      { id: "a1f3", titulo: "Reservar el aula magna", responsable: "Lucía", prioridad: 3, estado: "pendiente" },
      { id: "w4BW", titulo: "Pan", responsable: "X", prioridad: 1, estado: "pendiente" },
    ];
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => tareas }));

    await expect(obtenerTareas()).resolves.toHaveLength(2);
  });
});
