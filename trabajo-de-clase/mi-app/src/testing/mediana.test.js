// @vitest-environment node
// Ejercicio 2 · Cazadora de límites. Primero la lista de casos y qué debe pasar:
//   - vacío            -> lanza Error: la mediana de nada no existe (no devolver 0 ni NaN a escondidas)
//   - null / no array  -> lanza TypeError
//   - un elemento      -> ese elemento
//   - longitud impar   -> el del centro
//   - longitud par     -> la media de los dos centrales
//   - negativos        -> funcionan igual
//   - desordenados     -> ordena antes (de menor a mayor, numéricamente) y sin mutar la entrada
// Los tests se escribieron antes que la función: la primera ejecución fue todo rojo.
import { describe, expect, it } from "vitest";
import { mediana } from "./mediana.js";

describe("mediana", () => {
  it("lanza un error con un array vacío", () => {
    expect(() => mediana([])).toThrow("vacía");
  });

  it("lanza TypeError si recibe null o algo que no es un array", () => {
    expect(() => mediana(null)).toThrow(TypeError);
    expect(() => mediana("1,2,3")).toThrow(TypeError);
  });

  it("con un solo elemento devuelve ese elemento", () => {
    expect(mediana([7])).toBe(7);
  });

  it("con longitud impar devuelve el valor central", () => {
    expect(mediana([1, 3, 5])).toBe(3);
  });

  it("con longitud par devuelve la media de los dos centrales", () => {
    expect(mediana([1, 2, 3, 4])).toBe(2.5);
  });

  it("funciona con negativos", () => {
    expect(mediana([-5, -1, -3])).toBe(-3);
  });

  it("ordena numéricamente los desordenados (10 va después de 9)", () => {
    expect(mediana([10, 9, 1])).toBe(9);
  });

  it("no modifica el array que recibe", () => {
    const numeros = [3, 1, 2];
    mediana(numeros);
    expect(numeros).toEqual([3, 1, 2]);
  });
});
