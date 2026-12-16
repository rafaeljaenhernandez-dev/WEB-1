// @vitest-environment node
import { describe, expect, it } from "vitest";
import { esBisiesto } from "./bisiesto.js";

describe("esBisiesto", () => {
  it("2024 es bisiesto: divisible por 4", () => {
    expect(esBisiesto(2024)).toBe(true);
  });

  it("1900 NO es bisiesto: divisible por 100 pero no por 400", () => {
    expect(esBisiesto(1900)).toBe(false);
  });

  it("2000 es bisiesto: divisible por 400", () => {
    expect(esBisiesto(2000)).toBe(true);
  });

  it("2023 NO es bisiesto: año corriente", () => {
    expect(esBisiesto(2023)).toBe(false);
  });
});

// Prueba en modo watch (npm test): al cambiar la función por `return anio % 4 === 0`,
// Vitest relanza la suite al guardar y en menos de un segundo marca en rojo
// «1900 NO es bisiesto: divisible por 100 pero no por 400» (expected true to be false).
// El nombre del test ya dice qué regla se ha roto sin abrir el código.
