// Ejercicio 9 · El formulario a examen: HackU-tad (RHF + Zod) de la U4.
// Campos por getByLabelText: si no aparecen, se arregla la etiqueta, no el test.
// (El de «Nombre» se encuentra con /^nombre/i porque su label lleva el contador «(0/40)».)
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Inscripcion from "./Inscripcion.jsx";

async function rellenarValido(usuario) {
  await usuario.type(screen.getByLabelText(/^nombre/i), "Ada Lovelace");
  await usuario.type(screen.getByLabelText("Email"), "ada@u-tad.com");
  await usuario.selectOptions(screen.getByLabelText("Nivel"), "principiante");
  await usuario.click(screen.getByLabelText("JavaScript"));
  await usuario.click(screen.getByLabelText("Python"));
  await usuario.selectOptions(screen.getByLabelText("Talla de camiseta"), "M");
  await usuario.click(screen.getByLabelText(/acepto las normas/i));
}

describe("Inscripción HackU-tad", () => {
  it("al enviar vacío muestra los errores y no llama a onEnviar", async () => {
    const usuario = userEvent.setup();
    const onEnviar = vi.fn();
    render(<Inscripcion onEnviar={onEnviar} />);

    await usuario.click(screen.getByRole("button", { name: "Inscribirme" }));

    expect(await screen.findByText("El nombre necesita al menos 3 caracteres")).toBeInTheDocument();
    expect(screen.getByText("Ese email no cuela")).toBeInTheDocument();
    expect(screen.getByText("Marca al menos un lenguaje")).toBeInTheDocument();
    expect(screen.getByText("Tienes que aceptar las normas")).toBeInTheDocument();
    expect(onEnviar).not.toHaveBeenCalled();
  });

  it("al corregir un campo desaparece su error", async () => {
    const usuario = userEvent.setup();
    render(<Inscripcion onEnviar={vi.fn()} />);
    await usuario.click(screen.getByRole("button", { name: "Inscribirme" }));
    expect(await screen.findByText("Ese email no cuela")).toBeInTheDocument();

    await usuario.type(screen.getByLabelText("Email"), "ada@u-tad.com");

    // Tras el primer envío RHF revalida al cambiar el campo
    expect(screen.queryByText("Ese email no cuela")).not.toBeInTheDocument();
  });

  it("en nivel avanzada sin GitHub el error sale en el campo GitHub", async () => {
    const usuario = userEvent.setup();
    const onEnviar = vi.fn();
    render(<Inscripcion onEnviar={onEnviar} />);
    await rellenarValido(usuario);
    await usuario.selectOptions(screen.getByLabelText("Nivel"), "avanzada");

    await usuario.click(screen.getByRole("button", { name: "Inscribirme" }));

    expect(await screen.findByText("En nivel avanzada el GitHub es obligatorio")).toBeInTheDocument();
    expect(onEnviar).not.toHaveBeenCalled();
  });

  it("un envío válido entrega los datos correctos al callback y limpia el formulario", async () => {
    const usuario = userEvent.setup();
    const onEnviar = vi.fn();
    render(<Inscripcion onEnviar={onEnviar} />);
    await rellenarValido(usuario);

    await usuario.click(screen.getByRole("button", { name: "Inscribirme" }));

    expect(await screen.findByText("¡Inscripción recibida! 🎉", {}, { timeout: 2000 })).toBeInTheDocument();
    expect(onEnviar).toHaveBeenCalledWith({
      nombre: "Ada Lovelace",
      email: "ada@u-tad.com",
      nivel: "principiante",
      lenguajes: ["JavaScript", "Python"],
      github: "",
      tallaCamiseta: "M",
      aceptaNormas: true,
    });
    expect(screen.getByLabelText(/^nombre/i)).toHaveValue("");
  });
});
