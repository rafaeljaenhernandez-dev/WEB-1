import type { NextConfig } from "next";

// create-next-app 16.5 activa cacheComponents y partialPrefetching. Los quito,
// como en la M6: el cuaderno usa el modelo de caché de la unidad (opciones de
// fetch como revalidate y no-store, y force-dynamic en el libro de visitas).
const nextConfig: NextConfig = {
  // Reto de la Misión 2: ver (cache hit) / (cache skip) de cada fetch en la terminal
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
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
