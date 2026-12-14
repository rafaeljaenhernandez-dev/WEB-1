import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Vitest no lee next.config.ts: el alias @/ de tsconfig se repite aquí.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    // jsdom para los componentes. Los tests de la lógica y del API ponen
    // arriba `// @vitest-environment node`: se ejecutan en el servidor.
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
  },
});
