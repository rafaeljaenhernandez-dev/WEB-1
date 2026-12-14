import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { FichaGimnasio } from "@/lib/almacen";
import PanelEnVivo from "./PanelEnVivo";

// El router de Next.js no existe fuera de Next: se simula solo refresh, que
// es lo único que usa el panel. vi.hoisted porque vi.mock se sube arriba del todo.
const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

const ficha: FichaGimnasio = {
  slug: "box-lavapies",
  nombre: "Box Lavapiés",
  tipo: "Box de crossfit",
  barrio: "Lavapiés",
  plazas: 40,
  estado: "abierto",
  dentro: 14,
  porcentaje: 35,
  luz: "verde",
  actualizado: "2026-12-14T09:00:00.000Z",
  direccion: "Calle del Ave María, 8",
  descripcion: "",
  curva: [],
  horaActual: 10,
  proximaTranquila: 11,
  ultimosPasos: [],
};

// Una respuesta de fetch como las que da el API propio.
const respuesta = (status: number, cuerpo: unknown) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => cuerpo,
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
  refresh.mockClear();
});

describe("PanelEnVivo", () => {
  it("enseña el aforo que le pasa el servidor sin pedir nada al cargar", () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);

    render(<PanelEnVivo inicial={ficha} />);

    expect(screen.getByText("35 %")).toBeInTheDocument();
    expect(screen.getByText("Verde. Entra, hay sitio.")).toBeInTheDocument();
    expect(screen.getByText("14 de 40")).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("al pulsar «Entra alguien» manda un POST al torno y enseña el aforo nuevo", async () => {
    const fetch = vi.fn().mockResolvedValue(
      respuesta(201, {
        paso: { id: "p1", movimiento: "entrada", fecha: "2026-12-14T09:01:00.000Z" },
        estado: { ...ficha, dentro: 15, porcentaje: 38 },
      }),
    );
    vi.stubGlobal("fetch", fetch);
    const user = userEvent.setup();
    render(<PanelEnVivo inicial={ficha} />);

    await user.click(screen.getByRole("button", { name: "Entra alguien" }));

    expect(await screen.findByText("15 de 40")).toBeInTheDocument();
    expect(screen.getByText("38 %")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Ha entrado una persona.");
    expect(screen.getByText(/Entra · /)).toBeInTheDocument(); // aparece en los últimos pasos
    expect(fetch).toHaveBeenCalledWith(
      "/api/gimnasios/box-lavapies/torno",
      expect.objectContaining({ method: "POST", body: JSON.stringify({ movimiento: "entrada" }) }),
    );
    expect(refresh).toHaveBeenCalledTimes(1); // la barra lateral del layout se refresca
  });

  it("si el gimnasio está lleno (409) enseña el mensaje del API y no cambia el aforo", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(respuesta(409, { error: "El gimnasio está lleno: el torno no deja entrar a nadie más." })),
    );
    const user = userEvent.setup();
    render(<PanelEnVivo inicial={ficha} />);

    await user.click(screen.getByRole("button", { name: "Entra alguien" }));

    expect(await screen.findByText(/El gimnasio está lleno/)).toBeInTheDocument();
    expect(screen.getByText("14 de 40")).toBeInTheDocument();
    expect(refresh).not.toHaveBeenCalled();
  });

  it("si se cae la red avisa sin romperse", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    const user = userEvent.setup();
    render(<PanelEnVivo inicial={ficha} />);

    await user.click(screen.getByRole("button", { name: "Sale alguien" }));

    expect(await screen.findByText(/No hemos podido hablar con el torno/)).toBeInTheDocument();
  });

  it("con el gimnasio cerrado los botones del torno no se pueden pulsar", () => {
    render(<PanelEnVivo inicial={{ ...ficha, estado: "cerrado", dentro: 0, porcentaje: 0, luz: null }} />);

    expect(screen.getByRole("button", { name: "Entra alguien" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Sale alguien" })).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent("El gimnasio está cerrado");
  });

  describe("consulta periódica", () => {
    it("cada 5 segundos pregunta al API y pinta lo que responde", async () => {
      vi.useFakeTimers();
      const fetch = vi.fn().mockResolvedValue(respuesta(200, { ...ficha, dentro: 34, porcentaje: 85, luz: "rojo" }));
      vi.stubGlobal("fetch", fetch);
      render(<PanelEnVivo inicial={ficha} />);

      await act(() => vi.advanceTimersByTimeAsync(4999));
      expect(fetch).not.toHaveBeenCalled();

      await act(() => vi.advanceTimersByTimeAsync(1));
      expect(fetch).toHaveBeenCalledWith("/api/gimnasios/box-lavapies");
      expect(screen.getByText("34 de 40")).toBeInTheDocument();
      expect(screen.getByText("Rojo. Mejor luego.")).toBeInTheDocument();
    });

    it("si el API falla marca «Sin conexión» y se recupera en la siguiente consulta", async () => {
      vi.useFakeTimers();
      const fetch = vi
        .fn()
        .mockResolvedValueOnce(respuesta(503, { error: "Los tornos no responden" }))
        .mockResolvedValueOnce(respuesta(200, ficha));
      vi.stubGlobal("fetch", fetch);
      render(<PanelEnVivo inicial={ficha} />);

      await act(() => vi.advanceTimersByTimeAsync(5000));
      expect(screen.getByText("Sin conexión, reintentando")).toBeInTheDocument();

      await act(() => vi.advanceTimersByTimeAsync(5000));
      expect(screen.getByText("En directo")).toBeInTheDocument();
    });

    it("al salir de la ficha deja de preguntar (limpia el intervalo)", async () => {
      vi.useFakeTimers();
      const fetch = vi.fn().mockResolvedValue(respuesta(200, ficha));
      vi.stubGlobal("fetch", fetch);
      const { unmount } = render(<PanelEnVivo inicial={ficha} />);

      unmount();
      await vi.advanceTimersByTimeAsync(20000);

      expect(fetch).not.toHaveBeenCalled();
    });
  });
});
