import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ESTADOS, ETIQUETAS_ESTADO, esquemaFormularioTarea } from "../schemas/tarea.js";
import { crearTarea } from "../services/tareas.js";

const VACIO = { titulo: "", responsable: "", prioridad: 2, estado: "pendiente" };

export default function FormularioTarea() {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(esquemaFormularioTarea), defaultValues: VACIO });

  const crear = useMutation({
    mutationFn: crearTarea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tareas"] });
      reset();
    },
  });

  return (
    <form className="formulario" onSubmit={handleSubmit((datos) => crear.mutate(datos))} noValidate>
      <h2>Nueva tarea</h2>
      <div className="campo">
        <label htmlFor="titulo">Título</label>
        <input id="titulo" {...register("titulo")} />
        {errors.titulo && <p className="campo-error">{errors.titulo.message}</p>}
      </div>
      <div className="campo">
        <label htmlFor="responsable">Responsable</label>
        <input id="responsable" {...register("responsable")} />
        {errors.responsable && <p className="campo-error">{errors.responsable.message}</p>}
      </div>
      <div className="fila">
        <div className="campo">
          <label htmlFor="prioridad">Prioridad (1-3)</label>
          <input id="prioridad" type="number" {...register("prioridad")} />
          {errors.prioridad && <p className="campo-error">{errors.prioridad.message}</p>}
        </div>
        <div className="campo">
          <label htmlFor="estado">Estado</label>
          <select id="estado" {...register("estado")}>
            {ESTADOS.map((estado) => (
              <option key={estado} value={estado}>
                {ETIQUETAS_ESTADO[estado]}
              </option>
            ))}
          </select>
          {errors.estado && <p className="campo-error">{errors.estado.message}</p>}
        </div>
      </div>
      <button className="principal" disabled={crear.isPending}>
        {crear.isPending ? "Creando…" : "Crear tarea"}
      </button>
      {crear.isError && <p className="aviso-error">{crear.error.message}</p>}
    </form>
  );
}
