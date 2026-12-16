// Ejercicio 6 · El contador, por fin probado (RTL + user-event)
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Contador from "./Contador.jsx";

describe("Contador", () => {
  it("empieza en 0", () => {
    render(<Contador />);
    expect(screen.getByText("Cuenta: 0")).toBeInTheDocument();
  });

  it("un clic en +1 sube a 1", async () => {
    const usuario = userEvent.setup();
    render(<Contador />);
    await usuario.click(screen.getByRole("button", { name: "+1" }));
    expect(screen.getByText("Cuenta: 1")).toBeInTheDocument();
  });

  it("+3 sube exactamente 3", async () => {
    const usuario = userEvent.setup();
    render(<Contador />);
    await usuario.click(screen.getByRole("button", { name: "+3" }));
    expect(screen.getByText("Cuenta: 3")).toBeInTheDocument();
  });

  it("reiniciar vuelve al valor inicial", async () => {
    const usuario = userEvent.setup();
    render(<Contador inicial={5} />);
    await usuario.click(screen.getByRole("button", { name: "+3" }));
    await usuario.click(screen.getByRole("button", { name: "Reiniciar" }));
    expect(screen.getByText("Cuenta: 5")).toBeInTheDocument();
  });
});

// La versión con el bug de la instantánea: cuenta + 1 tres veces
function ContadorConBug() {
  const [cuenta, setCuenta] = useState(0);
  function sumarTres() {
    setCuenta(cuenta + 1);
    setCuenta(cuenta + 1);
    setCuenta(cuenta + 1);
  }
  return (
    <section>
      <p>Cuenta: {cuenta}</p>
      <button onClick={sumarTres}>+3</button>
    </section>
  );
}

describe("ContadorConBug", () => {
  // it.fails: el test pasa solo si la aserción falla. Lo dejo así para documentar
  // que el mismo test caza el bug: con la versión rota la cuenta se queda en 1.
  it.fails("el mismo test de +3 caza el bug de la instantánea", async () => {
    const usuario = userEvent.setup();
    render(<ContadorConBug />);
    await usuario.click(screen.getByRole("button", { name: "+3" }));
    expect(screen.getByText("Cuenta: 3")).toBeInTheDocument();
  });
});
