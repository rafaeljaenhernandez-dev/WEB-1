// @vitest-environment node
import { describe, expect, it } from "vitest";
import { leerFormulario, validarDemo } from "./esquemaDemo";

const valido = {
  gimnasio: "Gimnasio Prueba",
  email: "gerencia@prueba.es",
  plazas: "150",
  tornos: "si",
  mensaje: "",
};

describe("validarDemo", () => {
  it("acepta una solicitud completa y no devuelve los valores (el formulario se vacía)", () => {
    const estado = validarDemo(valido);
    expect(estado.ok).toBe(true);
    expect(estado.errores).toEqual({});
    expect(estado.valores).toEqual({});
    expect(estado.mensaje).toContain("gerencia@prueba.es");
  });

  it("con el formulario vacío marca los cuatro campos obligatorios y no el mensaje", () => {
    const estado = validarDemo({ gimnasio: "", email: "", plazas: "", mensaje: "" });
    expect(estado.ok).toBe(false);
    expect(Object.keys(estado.errores).sort()).toEqual(["email", "gimnasio", "plazas", "tornos"]);
  });

  // Test de regresión: con las plazas vacías, z.coerce convertía "" en 0 y el
  // error decía "10 plazas o más". Se vio probando el formulario en el navegador.
  it("con las plazas vacías dice que falta el número, no que son pocas", () => {
    const estado = validarDemo({ ...valido, plazas: "" });
    expect(estado.errores.plazas).toEqual(["Indica las plazas con un número"]);
  });

  it.each([
    ["9", "AforoYa es para gimnasios de 10 plazas o más"],
    ["5001", "¿Más de 5000 plazas? Escríbenos directamente"],
    ["12.5", "Las plazas tienen que ser un número entero"],
    ["muchas", "Indica las plazas con un número"],
  ])("con %s plazas: «%s»", (plazas, error) => {
    expect(validarDemo({ ...valido, plazas }).errores.plazas).toEqual([error]);
  });

  it("acepta justo los límites de 10 y 5000 plazas", () => {
    expect(validarDemo({ ...valido, plazas: "10" }).ok).toBe(true);
    expect(validarDemo({ ...valido, plazas: "5000" }).ok).toBe(true);
  });

  it("no da por bueno un nombre de solo espacios", () => {
    expect(validarDemo({ ...valido, gimnasio: "     " }).errores.gimnasio).toBeDefined();
  });

  it("devuelve lo escrito cuando hay errores, para no hacerlo escribir otra vez", () => {
    const conError = { ...valido, email: "no-es-email" };
    const estado = validarDemo(conError);
    expect(estado.errores.email).toBeDefined();
    expect(estado.valores).toEqual(conError);
  });
});

describe("leerFormulario", () => {
  it("se queda con los campos y quita los internos de React ($ACTION_…)", () => {
    const formData = new FormData();
    formData.append("$ACTION_ID_abc", "");
    formData.append("gimnasio", "Box Prueba");
    formData.append("tornos", "no");
    expect(leerFormulario(formData)).toEqual({ gimnasio: "Box Prueba", tornos: "no" });
  });
});
