import type { NextConfig } from "next";

// create-next-app 16.5 activa cacheComponents y partialPrefetching.
// Los quito: el PDF de la U6 dice que los Cache Components están en beta
// y que basta con las opciones de caché de fetch (no-store, revalidate),
// que es el modelo que usa esta app.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
