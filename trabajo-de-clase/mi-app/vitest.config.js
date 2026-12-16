import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Ejercicios de testing de la U7 sobre el proyecto de la U3
export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom para los componentes; los tests de lógica pura ponen arriba
    // `// @vitest-environment node`
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
