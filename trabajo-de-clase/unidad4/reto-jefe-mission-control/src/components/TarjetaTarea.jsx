import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ESTADOS, ETIQUETAS_ESTADO } from "../schemas/tarea.js";
import { borrarTarea, cambiarEstado } from "../services/tareas.js";

const SIGUIENTE = { pendiente: "en-curso", "en-curso": "hecha", hecha: "pendiente" };

export default function TarjetaTarea({ tarea }) {
  const queryClient = useQueryClient();
  const invalidar = () => queryClient.invalidateQueries({ queryKey: ["tareas"] });

  const borrar = useMutation({ mutationFn: borrarTarea, onSuccess: invalidar });
  const completar = useMutation({ mutationFn: cambiarEstado, onSuccess: invalidar });
  const ocupada = borrar.isPending || completar.isPending;

  return (
    <article className={`tarea ${tarea.estado}`}>
      <h3>{tarea.titulo}</h3>
      <p className="suave">
        {tarea.responsable} · prioridad {"🔥".repeat(tarea.prioridad)}
      </p>
      <p>{ETIQUETAS_ESTADO[tarea.estado]}</p>
      <div className="acciones">
        {tarea.estado !== "hecha" && (
          <button onClick={() => completar.mutate({ id: tarea.id, estado: "hecha" })} disabled={ocupada}>
            {completar.isPending ? "Guardando…" : "✅ Completar"}
          </button>
        )}
        <button
          onClick={() => completar.mutate({ id: tarea.id, estado: SIGUIENTE[tarea.estado] })}
          disabled={ocupada}
          title={`Pasar a ${SIGUIENTE[tarea.estado]}`}
        >
          ↻ {ESTADOS.includes(SIGUIENTE[tarea.estado]) && ETIQUETAS_ESTADO[SIGUIENTE[tarea.estado]]}
        </button>
        <button onClick={() => borrar.mutate(tarea.id)} disabled={ocupada}>
          {borrar.isPending ? "Borrando…" : "🗑️ Borrar"}
        </button>
      </div>
      {borrar.isError && <p className="aviso-error">{borrar.error.message}</p>}
      {completar.isError && <p className="aviso-error">{completar.error.message}</p>}
    </article>
  );
}
