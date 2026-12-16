// Capa de red: los tres tipos de error que distingue el usuario y las peticiones que salen
import { afterEach, describe, expect, it, vi } from "vitest";
import { ErrorApi, cambiarEstado, crearTarea, obtenerTareas } from "./tareas.js";

const TAREA = { id: "a1", titulo: "Reservar el aula", responsable: "Lucía", prioridad: 3, estado: "pendiente" };

function simularFetch(respuesta) {
  const fetchFalso = vi.fn().mockResolvedValue(respuesta);
  vi.stubGlobal("fetch", fetchFalso);
  return fetchFalso;
}

const ok = (cuerpo, status = 200) => ({ ok: true, status, json: async () => cuerpo });

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("services/tareas", () => {
  it("obtenerTareas pide VITE_API_URL/tareas y devuelve la lista validada", async () => {
    const fetchFalso = simularFetch(ok([TAREA]));
    await expect(obtenerTareas()).resolves.toEqual([TAREA]);
    expect(fetchFalso).toHaveBeenCalledWith("http://api.test/tareas", undefined);
  });

  it("error de red → ErrorApi de tipo red", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    await expect(obtenerTareas()).rejects.toMatchObject({ name: "ErrorApi", tipo: "red" });
  });

  it("respuesta 500 → ErrorApi de tipo http con el código", async () => {
    simularFetch({ ok: false, status: 500, json: async () => ({}) });
    const error = await obtenerTareas().catch((e) => e);
    expect(error).toBeInstanceOf(ErrorApi);
    expect(error.tipo).toBe("http");
    expect(error.message).toContain("500");
  });

  it("datos sin la forma esperada → ErrorApi de tipo datos", async () => {
    simularFetch(ok([{ ...TAREA, prioridad: "alta" }]));
    await expect(obtenerTareas()).rejects.toMatchObject({ tipo: "datos" });
  });

  it("crearTarea hace un POST con el JSON de la tarea", async () => {
    const fetchFalso = simularFetch(ok(TAREA, 201));
    const { id: _id, ...nueva } = TAREA;
    await crearTarea(nueva);
    const [url, opciones] = fetchFalso.mock.calls[0];
    expect(url).toBe("http://api.test/tareas");
    expect(opciones.method).toBe("POST");
    expect(JSON.parse(opciones.body)).toEqual(nueva);
  });

  it("cambiarEstado hace un PATCH solo con el estado", async () => {
    const fetchFalso = simularFetch(ok({ ...TAREA, estado: "hecha" }));
    await cambiarEstado({ id: "a1", estado: "hecha" });
    const [url, opciones] = fetchFalso.mock.calls[0];
    expect(url).toBe("http://api.test/tareas/a1");
    expect(opciones.method).toBe("PATCH");
    expect(JSON.parse(opciones.body)).toEqual({ estado: "hecha" });
  });
});
