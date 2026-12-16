// @vitest-environment node
// Temporizadores falsos: avanzamos el reloj a mano, así ningún test espera 500 ms de verdad
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { debounce } from "./debounce.js";

describe("debounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("no llama antes de que pase la pausa", () => {
    const fn = vi.fn();
    const conPausa = debounce(fn, 500);
    conPausa("a");
    vi.advanceTimersByTime(499);
    expect(fn).not.toHaveBeenCalled();
  });

  it("varias llamadas seguidas ejecutan solo la última", () => {
    const fn = vi.fn();
    const conPausa = debounce(fn, 500);
    conPausa("r");
    vi.advanceTimersByTime(100);
    conPausa("ri");
    vi.advanceTimersByTime(100);
    conPausa("ric");
    vi.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("ric");
  });

  it("una llamada después de la pausa vuelve a ejecutar", () => {
    const fn = vi.fn();
    const conPausa = debounce(fn, 500);
    conPausa(1);
    vi.advanceTimersByTime(500);
    conPausa(2);
    vi.advanceTimersByTime(500);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith(2);
  });
});
