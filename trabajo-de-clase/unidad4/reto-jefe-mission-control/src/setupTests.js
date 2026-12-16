// Matchers de jest-dom (toBeInTheDocument, toHaveTextContent…) para Vitest
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Sin globals: true, RTL no desmonta solo entre tests: se limpia a mano
afterEach(() => {
  cleanup();
});
