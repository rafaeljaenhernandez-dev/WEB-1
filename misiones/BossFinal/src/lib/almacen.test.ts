// @vitest-environment node
import { beforeEach, describe, expect, it } from "vitest";
import { leerGimnasio, leerGimnasios, registrarPaso, TornosCaidosError, vaciarAlmacen } from "./almacen";

// La hora se pasa siempre a mano (las 10:00 o las 3:00): así los tests dan lo
// mismo a cualquier hora del día. A las 10:00 Box Lavapiés espera un 33 % de
// sus 40 plazas, así que arranca con 13 personas dentro.
const DIEZ = 10;
const TRES = 3;

beforeEach(() => {
  vaciarAlmacen();
});

describe("leerGimnasio", () => {
  it("da null si el gimnasio no existe", async () => {
    expect(await leerGimnasio("no-existe", DIEZ)).toBeNull();
  });

  it("lanza TornosCaidosError si el gimnasio existe pero sus tornos no responden", async () => {
    await expect(leerGimnasio("gym-tetuan", DIEZ)).rejects.toThrow(TornosCaidosError);
    await expect(leerGimnasio("gym-tetuan", DIEZ)).rejects.toThrow("Los tornos de Gym Tetuán no responden");
  });

  it("arranca con el aforo típico de esa hora", async () => {
    const ficha = await leerGimnasio("box-lavapies", DIEZ);
    expect(ficha).toMatchObject({ estado: "abierto", dentro: 13, plazas: 40, porcentaje: 33, luz: "verde" });
  });
});

describe("registrarPaso", () => {
  it("guarda el paso y lo ve la siguiente lectura", async () => {
    const resultado = await registrarPaso("box-lavapies", "entrada", DIEZ);
    expect(resultado.ok).toBe(true);

    const ficha = await leerGimnasio("box-lavapies", DIEZ);
    expect(ficha?.dentro).toBe(14);
    expect(ficha?.ultimosPasos).toHaveLength(1);
    expect(ficha?.ultimosPasos[0].movimiento).toBe("entrada");
  });

  it("deja entrar hasta llenar las plazas y después responde lleno", async () => {
    let entradas = 0;
    let ultimo = await registrarPaso("box-lavapies", "entrada", DIEZ);
    while (ultimo.ok) {
      entradas++;
      ultimo = await registrarPaso("box-lavapies", "entrada", DIEZ);
    }
    expect(entradas).toBe(40 - 13);
    expect(ultimo).toEqual({ ok: false, fallo: "lleno" });

    const ficha = await leerGimnasio("box-lavapies", DIEZ);
    expect(ficha).toMatchObject({ dentro: 40, porcentaje: 100, luz: "rojo" });
  });

  it("deja salir hasta vaciarlo y después responde vacío", async () => {
    for (let i = 0; i < 13; i++) {
      expect((await registrarPaso("box-lavapies", "salida", DIEZ)).ok).toBe(true);
    }
    expect(await registrarPaso("box-lavapies", "salida", DIEZ)).toEqual({ ok: false, fallo: "vacio" });
  });

  it("guarda solo los 5 últimos pasos, el más reciente primero", async () => {
    const ids: string[] = [];
    for (let i = 0; i < 7; i++) {
      const resultado = await registrarPaso("box-lavapies", "entrada", DIEZ);
      if (resultado.ok) ids.push(resultado.paso.id);
    }
    const ficha = await leerGimnasio("box-lavapies", DIEZ);
    expect(ficha?.ultimosPasos.map((p) => p.id)).toEqual(ids.slice(-5).reverse());
  });

  it("cada gimnasio lleva su propia cuenta", async () => {
    await registrarPaso("box-lavapies", "entrada", DIEZ);
    const centro = await leerGimnasio("gimnasio-centro", DIEZ);
    expect(centro?.ultimosPasos).toEqual([]);
  });

  it.each([
    ["no-existe", "no-existe"],
    ["gym-tetuan", "tornos-caidos"],
  ])("con %s responde %s", async (slug, fallo) => {
    expect(await registrarPaso(slug, "entrada", DIEZ)).toEqual({ ok: false, fallo });
  });

  it("con el gimnasio cerrado no registra nada", async () => {
    expect(await registrarPaso("box-lavapies", "entrada", TRES)).toEqual({ ok: false, fallo: "cerrado" });
  });
});

describe("leerGimnasios", () => {
  it("de madrugada da todos cerrados menos el que no tiene datos", async () => {
    const lista = await leerGimnasios(TRES);
    expect(lista).toHaveLength(6);
    expect(lista.find((g) => g.slug === "gym-tetuan")?.estado).toBe("sin-datos");
    expect(lista.filter((g) => g.estado === "cerrado")).toHaveLength(5);
  });
});
