// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { reintentar } from "./reintentar.js";

describe("reintentar", () => {
  it("si funciona a la primera, llama una sola vez", async () => {
    const fn = vi.fn().mockReturnValue("ok");
    await expect(reintentar(fn, 3)).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("deja de reintentar al primer éxito", async () => {
    const fn = vi
      .fn()
      .mockImplementationOnce(() => {
        throw new Error("1");
      })
      .mockImplementationOnce(() => {
        throw new Error("2");
      })
      .mockReturnValue("ok");

    await expect(reintentar(fn, 5)).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(3); // 2 fallos + 1 éxito, ni una más
  });

  it("se llama exactamente `veces` veces si siempre falla", async () => {
    const fn = vi.fn(() => {
      throw new Error("siempre");
    });
    await expect(reintentar(fn, 4)).rejects.toThrow("siempre");
    expect(fn).toHaveBeenCalledTimes(4);
  });

  it("re-lanza el ÚLTIMO error, no el primero", async () => {
    const fn = vi
      .fn()
      .mockImplementationOnce(() => {
        throw new Error("primero");
      })
      .mockImplementationOnce(() => {
        throw new Error("último");
      });
    await expect(reintentar(fn, 2)).rejects.toThrow("último");
  });

  it("también vale con funciones asíncronas que rechazan", async () => {
    const fn = vi.fn().mockRejectedValueOnce(new Error("red")).mockResolvedValue({ datos: 1 });
    await expect(reintentar(fn, 2)).resolves.toEqual({ datos: 1 });
    expect(fn).toHaveBeenCalledTimes(2);
  });
});
