import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    // .env no está en git: los tests fijan su propia URL (fetch siempre va simulado)
    env: { VITE_API_URL: "http://api.test" },
  },
});
