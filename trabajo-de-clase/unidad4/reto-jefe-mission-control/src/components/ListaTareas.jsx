import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ESTADOS, ETIQUETAS_ESTADO } from "../schemas/tarea.js";
import { obtenerTareas } from "../services/tareas.js";
import TarjetaTarea from "./TarjetaTarea.jsx";

const ICONOS_ERROR = { red: "📡", http: "🚫", datos: "🧩" };

export default function ListaTareas() {
  const [filtro, setFiltro] = useState("todas");

  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["tareas"],
    queryFn: obtenerTareas,
    // 10 s frescas: varias personas de la asociación tocan la lista, así que no
    // conviene servir caché vieja mucho rato, pero tampoco refetch en cada foco.
    // Nuestras propias mutaciones invalidan la query, así que eso sí se ve al instante.
    staleTime: 10_000,
  });

  if (isPending) return <p className="suave">Cargando tareas…</p>;
  if (isError) {
    return (
      <p role="alert" className="aviso-error">
        {ICONOS_ERROR[error.tipo] ?? "⚠️"} {error.message}
      </p>
    );
  }

  // Contadores derivados de data: no son estado
  const pendientes = data.filter((tarea) => tarea.estado !== "hecha").length;
  const visibles = filtro === "todas" ? data : data.filter((tarea) => tarea.estado === filtro);

  return (
    <section>
      <div className="cabecera-lista">
        <h2>
          Tareas <span className="suave">({pendientes} sin terminar de {data.length})</span>
        </h2>
        {isFetching && <span className="suave">Actualizando…</span>}
      </div>
      <div className="filtros">
        {["todas", ...ESTADOS].map((estado) => (
          <button key={estado} className={estado === filtro ? "activo" : ""} onClick={() => setFiltro(estado)}>
            {estado === "todas" ? "Todas" : ETIQUETAS_ESTADO[estado]}
          </button>
        ))}
      </div>
      {visibles.length === 0 && <p className="suave">No hay tareas en este estado.</p>}
      <div className="rejilla">
        {visibles.map((tarea) => (
          <TarjetaTarea key={tarea.id} tarea={tarea} />
        ))}
      </div>
    </section>
  );
}
