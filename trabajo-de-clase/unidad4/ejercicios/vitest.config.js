import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Ejercicios 8 y 9 de testing de la U7 sobre el proyecto de la U4
export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom para los componentes; los tests de lógica pura ponen arriba
    // `// @vitest-environment node`
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
