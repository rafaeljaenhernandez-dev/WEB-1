// Matchers de jest-dom (toBeInTheDocument, toHaveTextContent…) para Vitest.
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// RTL solo desmonta solo lo renderizado si Vitest tiene globals: true. Aquí
// los tests importan describe/it de "vitest", así que se limpia a mano: si
// no, cada test ve también los componentes de los anteriores.
afterEach(() => {
  cleanup();
});
