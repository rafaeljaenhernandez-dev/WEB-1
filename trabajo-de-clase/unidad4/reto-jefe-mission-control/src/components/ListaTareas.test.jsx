// Componentes por rol + user-event, con fetch simulado (los tres estados y una mutación)
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import ListaTareas from "./ListaTareas.jsx";

const TAREAS = [
  { id: "a1", titulo: "Reservar el aula magna", responsable: "Lucía", prioridad: 3, estado: "pendiente" },
  { id: "b2", titulo: "Diseñar el cartel", responsable: "Marcos", prioridad: 2, estado: "en-curso" },
  { id: "c3", titulo: "Pedir camisetas", responsable: "Rafa", prioridad: 1, estado: "hecha" },
];

const ok = (cuerpo) => ({ ok: true, status: 200, json: async () => cuerpo });

function renderizar() {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={cliente}>
      <ListaTareas />
    </QueryClientProvider>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ListaTareas", () => {
  it("carga → datos, con el contador derivado", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(ok(TAREAS)));
    renderizar();

    expect(screen.getByText("Cargando tareas…")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Reservar el aula magna" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Tareas/ })).toHaveTextContent("2 sin terminar de 3");
  });

  it("error del servidor: alerta con el código", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503, json: async () => ({}) }));
    renderizar();
    expect(await screen.findByRole("alert")).toHaveTextContent("503");
  });

  it("error de red: alerta que dice cómo arrancar la API", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    renderizar();
    expect(await screen.findByRole("alert")).toHaveTextContent("npm run api");
  });

  it("el filtro por estado deja solo las tareas hechas", async () => {
    const usuario = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(ok(TAREAS)));
    renderizar();
    await screen.findByRole("heading", { name: "Reservar el aula magna" });

    await usuario.click(screen.getByRole("button", { name: "✅ Hecha" }));

    expect(screen.getByRole("heading", { name: "Pedir camisetas" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Reservar el aula magna" })).not.toBeInTheDocument();
  });

  it("completar una tarea manda un PATCH y vuelve a pedir la lista (invalidación)", async () => {
    const usuario = userEvent.setup();
    const fetchFalso = vi.fn((url, opciones) =>
      Promise.resolve(opciones?.method === "PATCH" ? ok({ ...TAREAS[0], estado: "hecha" }) : ok(TAREAS)),
    );
    vi.stubGlobal("fetch", fetchFalso);
    renderizar();
    const titulo = await screen.findByRole("heading", { name: "Reservar el aula magna" });
    const tarjeta = titulo.closest("article");

    await usuario.click(within(tarjeta).getByRole("button", { name: "✅ Completar" }));

    await vi.waitFor(() => expect(fetchFalso).toHaveBeenCalledTimes(3)); // GET, PATCH y GET de nuevo
    expect(fetchFalso.mock.calls[1][0]).toBe("http://api.test/tareas/a1");
    expect(fetchFalso.mock.calls[1][1].method).toBe("PATCH");
  });
});
