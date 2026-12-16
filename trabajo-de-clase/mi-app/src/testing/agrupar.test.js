// @vitest-environment node
// Predicción (escrita antes de ejecutar): falla el toBe y pasa el toEqual.
// toBe compara con Object.is, es decir, si son la MISMA referencia. La función
// crea un objeto nuevo y el esperado es otro objeto literal del test: dos
// referencias distintas aunque tengan el mismo contenido (U2: referencia vs valor).
// toEqual compara el contenido de forma recursiva, así que pasa.
// Para que toBe pasara, la función tendría que devolver exactamente el objeto
// `esperado` que creó el test (por ejemplo, recibirlo y devolverlo): sería absurdo,
// porque dejaría de agrupar nada.
import { describe, expect, it } from "vitest";
import { agruparPorNivel } from "./agrupar.js";

const ALUMNOS = [
  { nombre: "Ada", nivel: "avanzado" },
  { nombre: "Linus", nivel: "medio" },
  { nombre: "Grace", nivel: "avanzado" },
];

const esperado = {
  avanzado: [
    { nombre: "Ada", nivel: "avanzado" },
    { nombre: "Grace", nivel: "avanzado" },
  ],
  medio: [{ nombre: "Linus", nivel: "medio" }],
};

describe("agruparPorNivel", () => {
  it("con toEqual: mismo contenido, pasa", () => {
    expect(agruparPorNivel(ALUMNOS)).toEqual(esperado);
  });

  it("con toBe: distinta referencia, falla (por eso lo dejo como .not)", () => {
    // Sin el .not, Vitest dice: «expected { …(2) } to be { …(2) } // Object.is equality»,
    // «Received: serializes to the same string» y sugiere cambiar toBe por toStrictEqual.
    expect(agruparPorNivel(ALUMNOS)).not.toBe(esperado);
  });

  it("los alumnos de dentro sí son las mismas referencias de la entrada", () => {
    const resultado = agruparPorNivel(ALUMNOS);
    expect(resultado.avanzado[0]).toBe(ALUMNOS[0]);
  });
});
