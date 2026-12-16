// Ejercicio 7 · Lista de tareas: la de la U3 es la Forja de hábitos (añadir, marcar, borrar).
// Solo queries por rol y user-event; nada de data-testid.
// Dos arreglos en el HTML, no en el test: el input no tenía nombre accesible
// (getByRole("textbox", { name }) no lo encontraba) y el botón de «hecho» no
// decía si estaba pulsado (ahora lleva aria-pressed).
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import AppHabitos from "./AppHabitos.jsx";

function anadir(usuario, nombre) {
  return usuario
    .type(screen.getByRole("textbox", { name: "Nuevo hábito" }), nombre)
    .then(() => usuario.click(screen.getByRole("button", { name: "Añadir" })));
}

function itemDe(nombre) {
  return screen.getAllByRole("listitem").find((item) => within(item).queryByText(nombre));
}

describe("Forja de hábitos", () => {
  it("añadir un hábito lo muestra en la lista y limpia el campo", async () => {
    const usuario = userEvent.setup();
    render(<AppHabitos />);
    const antes = screen.getAllByRole("listitem").length;

    await anadir(usuario, "Salir a correr");

    expect(screen.getAllByRole("listitem")).toHaveLength(antes + 1);
    expect(screen.getByText("Salir a correr")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Nuevo hábito" })).toHaveValue("");
  });

  it("no añade hábitos vacíos ni de solo espacios", async () => {
    const usuario = userEvent.setup();
    render(<AppHabitos />);
    const antes = screen.getAllByRole("listitem").length;

    await anadir(usuario, "   ");

    expect(screen.getAllByRole("listitem")).toHaveLength(antes);
  });

  it("completarlo lo marca como hecho y suma un día a la racha", async () => {
    const usuario = userEvent.setup();
    render(<AppHabitos />);
    await anadir(usuario, "Leer 10 páginas");
    const item = itemDe("Leer 10 páginas");

    await usuario.click(within(item).getByRole("button", { name: "Hecho hoy" }));

    expect(within(item).getByRole("button", { name: "✔ Hecho" })).toHaveAttribute("aria-pressed", "true");
    expect(within(item).getByText(/Racha: 1 día$/)).toBeInTheDocument();
  });

  it("borrarlo lo quita de la lista", async () => {
    const usuario = userEvent.setup();
    render(<AppHabitos />);
    await anadir(usuario, "Beber agua");

    await usuario.click(within(itemDe("Beber agua")).getByRole("button", { name: "Eliminar" }));

    expect(screen.queryByText("Beber agua")).not.toBeInTheDocument();
  });
});
