// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { vaciarAlmacen } from "@/lib/almacen";
import { POST } from "./route";

// El handler se llama como lo haría Next.js: con un Request y los params como Promise.
const contexto = (slug: string) => ({ params: Promise.resolve({ slug }) });
const peticion = (cuerpo: string) =>
  new Request("http://localhost/api/gimnasios/x/torno", { method: "POST", body: cuerpo });
const entrada = JSON.stringify({ movimiento: "entrada" });

// El API mira la hora de Madrid: se fija el reloj (solo Date) para que el
// gimnasio esté abierto. 09:00 UTC en diciembre son las 10:00 en Madrid.
beforeEach(() => {
  vaciarAlmacen();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-14T09:00:00Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("POST /api/gimnasios/[slug]/torno", () => {
  it("201 al registrar una entrada, con el paso y el aforo nuevo", async () => {
    const respuesta = await POST(peticion(entrada), contexto("box-lavapies"));
    expect(respuesta.status).toBe(201);

    const datos = await respuesta.json();
    expect(datos.paso.movimiento).toBe("entrada");
    expect(datos.estado).toMatchObject({ slug: "box-lavapies", dentro: 14, plazas: 40 });
  });

  it("400 si el cuerpo no es JSON", async () => {
    const respuesta = await POST(peticion("hola"), contexto("box-lavapies"));
    expect(respuesta.status).toBe(400);
    expect((await respuesta.json()).error).toMatch(/JSON/);
  });

  it.each([
    ["un movimiento que no existe", JSON.stringify({ movimiento: "saltar" })],
    ["sin movimiento", JSON.stringify({})],
    ["el JSON null", "null"],
    ["un array", JSON.stringify(["entrada"])],
  ])("400 con %s", async (_caso, cuerpo) => {
    const respuesta = await POST(peticion(cuerpo), contexto("box-lavapies"));
    expect(respuesta.status).toBe(400);
  });

  it("404 si el gimnasio no existe", async () => {
    const respuesta = await POST(peticion(entrada), contexto("no-existe"));
    expect(respuesta.status).toBe(404);
  });

  it("503 si los tornos del gimnasio no responden", async () => {
    const respuesta = await POST(peticion(entrada), contexto("gym-tetuan"));
    expect(respuesta.status).toBe(503);
  });

  it("409 cuando el gimnasio ya está lleno, y no cuenta esa entrada", async () => {
    // 13 dentro a las 10:00: caben 27 más.
    for (let i = 0; i < 27; i++) {
      expect((await POST(peticion(entrada), contexto("box-lavapies"))).status).toBe(201);
    }
    const respuesta = await POST(peticion(entrada), contexto("box-lavapies"));
    expect(respuesta.status).toBe(409);
    expect((await respuesta.json()).error).toMatch(/lleno/);
  });

  it("409 de madrugada, con el gimnasio cerrado", async () => {
    vi.setSystemTime(new Date("2026-12-14T02:00:00Z")); // las 3:00 en Madrid
    const respuesta = await POST(peticion(entrada), contexto("box-lavapies"));
    expect(respuesta.status).toBe(409);
    expect((await respuesta.json()).error).toMatch(/cerrado/);
  });
});
