import { useState } from "react";
import { PROYECTOS } from "./proyectos.js";
import TarjetaProyecto from "./TarjetaProyecto.jsx";

// Todas las etiquetas sin repetir, derivadas de los datos
const ETIQUETAS = ["Todas", ...new Set(PROYECTOS.flatMap((proyecto) => proyecto.etiquetas))];

export default function DevFolio() {
  // Reto: filtro de etiquetas con useState
  const [filtro, setFiltro] = useState("Todas");
  const visibles = filtro === "Todas" ? PROYECTOS : PROYECTOS.filter((p) => p.etiquetas.includes(filtro));

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold">🖼️ DevFolio</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Los proyectos de Programación Web I.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {ETIQUETAS.map((etiqueta) => (
          <button
            key={etiqueta}
            onClick={() => setFiltro(etiqueta)}
            aria-pressed={etiqueta === filtro}
            className={
              etiqueta === filtro
                ? "cursor-pointer rounded-full bg-indigo-600 px-3 py-1 text-sm text-white focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-hidden"
                : "cursor-pointer rounded-full bg-slate-200 px-3 py-1 text-sm transition hover:bg-slate-300 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-hidden dark:bg-slate-800 dark:hover:bg-slate-700"
            }
          >
            {etiqueta}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((proyecto) => (
          <TarjetaProyecto key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>
    </main>
  );
}
