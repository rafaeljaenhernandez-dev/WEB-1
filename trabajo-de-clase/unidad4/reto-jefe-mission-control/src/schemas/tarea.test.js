// @vitest-environment node
// Suite unitaria de los esquemas: los topes del dominio, con nombres que dicen la regla
import { describe, expect, it } from "vitest";
import { esquemaFormularioTarea, esquemaTarea } from "./tarea.js";

const VALIDA = { titulo: "Pedir el aula", responsable: "Lucía", prioridad: "2", estado: "pendiente" };

function errores(datos) {
  const resultado = esquemaFormularioTarea.safeParse(datos);
  return resultado.success ? [] : resultado.error.issues.map((issue) => `${issue.path[0]}: ${issue.message}`);
}

describe("esquemaFormularioTarea", () => {
  it("acepta una tarea válida y convierte la prioridad de texto a número", () => {
    expect(esquemaFormularioTarea.parse(VALIDA).prioridad).toBe(2);
  });

  it("título: 3 caracteres no llegan, 4 sí", () => {
    expect(errores({ ...VALIDA, titulo: "Pan" })).toEqual(["titulo: El título necesita al menos 4 caracteres"]);
    expect(errores({ ...VALIDA, titulo: "Pans" })).toEqual([]);
  });

  it("título: 80 caracteres caben, 81 no", () => {
    expect(errores({ ...VALIDA, titulo: "a".repeat(80) })).toEqual([]);
    expect(errores({ ...VALIDA, titulo: "a".repeat(81) })).toEqual(["titulo: Máximo 80 caracteres"]);
  });

  it("título: los espacios de los lados no cuentan (trim)", () => {
    expect(errores({ ...VALIDA, titulo: "   Pan   " })).toHaveLength(1);
  });

  it("prioridad: 1 y 3 son los topes; 0 y 4 se rechazan", () => {
    expect(errores({ ...VALIDA, prioridad: "1" })).toEqual([]);
    expect(errores({ ...VALIDA, prioridad: "3" })).toEqual([]);
    expect(errores({ ...VALIDA, prioridad: "0" })).toEqual(["prioridad: Mínimo 1"]);
    expect(errores({ ...VALIDA, prioridad: "4" })).toEqual(["prioridad: Máximo 3"]);
  });

  it("prioridad: decimales no (2.5)", () => {
    expect(errores({ ...VALIDA, prioridad: "2.5" })).toHaveLength(1);
  });

  it("estado: solo los tres posibles", () => {
    expect(errores({ ...VALIDA, estado: "archivada" })).toEqual(["estado: Elige un estado"]);
  });
});

describe("esquemaTarea (respuestas)", () => {
  it("exige un id de texto como los que genera json-server", () => {
    const tarea = { id: 7, titulo: "Algo", responsable: "Ana", prioridad: 1, estado: "hecha" };
    expect(esquemaTarea.safeParse(tarea).success).toBe(false);
    expect(esquemaTarea.safeParse({ ...tarea, id: "7" }).success).toBe(true);
  });

  it("rechaza un estado que la app no sabe pintar", () => {
    const tarea = { id: "a", titulo: "Algo", responsable: "Ana", prioridad: 1, estado: "borrada" };
    expect(esquemaTarea.safeParse(tarea).success).toBe(false);
  });
});
