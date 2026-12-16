// Ejercicio 8 · Red simulada: los tres tests canónicos sobre el muro de Ágora.
// Se simula fetch (la frontera con la red), no servicios.js: así el test
// ejecuta de verdad mi código de servicios, la validación con Zod y la UI.
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Agora from "./Agora.jsx";

const MENSAJES = [
  { id: 1, userId: 1, title: "Bienvenida al muro", body: "Primer mensaje de prueba" },
  { id: 2, userId: 1, title: "Segundo mensaje", body: "Otro mensaje de prueba" },
];

function respuesta(cuerpo, { ok = true, status = 200 } = {}) {
  return { ok, status, json: async () => cuerpo };
}

// Un QueryClient nuevo por test (sin caché compartida) y sin reintentos:
// si no, un error tarda ~7 s en llegar porque Query reintenta 3 veces
function renderizar() {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={cliente}>
      <Agora />
    </QueryClientProvider>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Ágora · muro", () => {
  it("carga → datos: primero «Cargando…» y luego los mensajes", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta(MENSAJES)));
    renderizar();

    expect(screen.getByText("Cargando el muro…")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Bienvenida al muro" })).toBeInTheDocument();
    expect(screen.queryByText("Cargando el muro…")).not.toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining("/posts?_limit=10"), undefined);
  });

  it("carga → error del servidor (ok: false): alerta con el código", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({}, { ok: false, status: 500 })));
    renderizar();

    expect(await screen.findByRole("alert")).toHaveTextContent("HTTP 500");
  });

  it("error de red: fetch rechaza y la UI avisa sin reventar", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("caída")));
    renderizar();

    expect(await screen.findByRole("alert")).toHaveTextContent("caída");
  });

  it("datos con forma rara (id como texto): Zod los rechaza y sale el error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta([{ ...MENSAJES[0], id: "uno" }])));
    renderizar();

    expect(await screen.findByRole("alert")).toBeInTheDocument();
  });
});

// Cobertura (npm run coverage -- src/mision3-agora):
//   Agora.jsx     66 % de líneas: sin cubrir el formulario de publicar (onSuccess con
//                 invalidación y reset) y el botón de borrar.
//   servicios.js  69 % de líneas: sin cubrir publicarMensaje y borrarMensaje.
// Es lo esperado: estos tests son de lectura (carga, datos y errores). Las
// mutaciones necesitarían sus propios tests con user-event y un fetch que
// distinga el método (GET, POST, DELETE).
