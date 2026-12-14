// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { vaciarAlmacen } from "@/lib/almacen";
import { GET as GETFicha } from "./[slug]/route";
import { GET as GETLista } from "./route";

beforeEach(() => {
  vaciarAlmacen();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-14T09:00:00Z")); // las 10:00 en Madrid
});

afterEach(() => {
  vi.useRealTimers();
});

describe("GET /api/gimnasios", () => {
  it("200 con los seis gimnasios", async () => {
    const respuesta = await GETLista(new Request("http://localhost/api/gimnasios"));
    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toHaveLength(6);
  });

  it("con ?luz=verde solo devuelve gimnasios en verde", async () => {
    const respuesta = await GETLista(new Request("http://localhost/api/gimnasios?luz=verde"));
    const lista: { luz: string | null }[] = await respuesta.json();
    expect(lista.length).toBeGreaterThan(0);
    expect(lista.every((g) => g.luz === "verde")).toBe(true);
  });

  it("400 si la luz no es del semáforo", async () => {
    const respuesta = await GETLista(new Request("http://localhost/api/gimnasios?luz=azul"));
    expect(respuesta.status).toBe(400);
    expect((await respuesta.json()).error).toContain("azul");
  });
});

describe("GET /api/gimnasios/[slug]", () => {
  const pedir = (slug: string) =>
    GETFicha(new Request(`http://localhost/api/gimnasios/${slug}`), { params: Promise.resolve({ slug }) });

  it("200 con la ficha", async () => {
    const respuesta = await pedir("fit-chamberi");
    expect(respuesta.status).toBe(200);
    expect(await respuesta.json()).toMatchObject({ slug: "fit-chamberi", nombre: "Fit Chamberí" });
  });

  it("404 si no existe", async () => {
    expect((await pedir("no-existe")).status).toBe(404);
  });

  it("503 si existe pero sus tornos no responden", async () => {
    expect((await pedir("gym-tetuan")).status).toBe(503);
  });
});
