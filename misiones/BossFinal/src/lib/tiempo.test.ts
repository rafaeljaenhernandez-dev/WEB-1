// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { describirTiempo, leerTiempoMadrid } from "./tiempo";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("describirTiempo", () => {
  it.each([
    [0, "Despejado", "menos"],
    [2, "Nubes y claros", "normal"],
    [45, "Niebla", "normal"],
    [61, "Lluvia", "mas"],
    [73, "Nieve", "mas"],
    [95, "Tormenta", "mas"],
  ])("el código %i es %s (efecto en el aforo: %s)", (codigo, texto, efecto) => {
    expect(describirTiempo(codigo)).toEqual({ texto, efecto });
  });

  it("un código que no conoce no cambia el aforo", () => {
    expect(describirTiempo(4)).toEqual({ texto: "Tiempo desconocido", efecto: "normal" });
  });
});

describe("leerTiempoMadrid", () => {
  // La red es una frontera: se simula fetch, nunca se llama a Open-Meteo de verdad.
  it("redondea la temperatura y se queda con lo que usa la app", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ current: { temperature_2m: -1.6, weather_code: 45, time: "2026-12-14T09:15" } }),
      }),
    );
    expect(await leerTiempoMadrid()).toEqual({ temperatura: -2, codigo: 45, hora: "2026-12-14T09:15" });
  });

  it("lanza un error si Open-Meteo responde con un error HTTP", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(leerTiempoMadrid()).rejects.toThrow("Open-Meteo respondió 500");
  });
});
