import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { borrarMensaje, esquemaNuevoMensaje, obtenerMuro, publicarMensaje } from "./servicios.js";

// Nota: jsonplaceholder simula las escrituras (no persiste). Lo que se ve es el
// ciclo mutación → invalidación → refetch en la pestaña Network.

function Publicar() {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(esquemaNuevoMensaje), defaultValues: { title: "", body: "" } });

  const publicar = useMutation({
    mutationFn: publicarMensaje,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mensajes"] });
      // Reto: reset aquí y no justo tras mutate(). mutate no espera: si el POST
      // falla, el usuario perdería lo que escribió. En onSuccess solo se limpia
      // cuando el servidor ha aceptado el mensaje.
      reset();
    },
  });

  return (
    <form className="formulario" onSubmit={handleSubmit((datos) => publicar.mutate(datos))} noValidate>
      <div className="campo">
        <label htmlFor="titulo-agora">Título</label>
        <input id="titulo-agora" {...register("title")} />
        {errors.title && <p className="campo-error">{errors.title.message}</p>}
      </div>
      <div className="campo">
        <label htmlFor="cuerpo-agora">Mensaje</label>
        <textarea id="cuerpo-agora" rows="3" {...register("body")} />
        {errors.body && <p className="campo-error">{errors.body.message}</p>}
      </div>
      <button className="principal" disabled={publicar.isPending}>
        {publicar.isPending ? "Publicando…" : "Publicar"}
      </button>
      {publicar.isError && <p className="aviso-error">No se pudo publicar: {publicar.error.message}</p>}
      {publicar.isSuccess && <p className="exito">Mensaje publicado (id {publicar.data.id}) ✔</p>}
    </form>
  );
}

function Mensaje({ mensaje }) {
  const queryClient = useQueryClient();
  const borrar = useMutation({
    mutationFn: borrarMensaje,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["mensajes"] }),
  });

  return (
    <article className="tarjeta">
      <h3>{mensaje.title}</h3>
      <p>{mensaje.body}</p>
      <button onClick={() => borrar.mutate(mensaje.id)} disabled={borrar.isPending}>
        {borrar.isPending ? "Borrando…" : "🗑️ Borrar"}
      </button>
      {borrar.isError && <p className="aviso-error">{borrar.error.message}</p>}
    </article>
  );
}

export default function Agora() {
  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["mensajes"],
    queryFn: obtenerMuro,
  });

  return (
    <section>
      <h2>🔄 Ágora, el muro de mensajes</h2>
      <div className="tarjeta">
        <Publicar />
      </div>
      {isFetching && !isPending && <p className="suave">Actualizando…</p>}
      {isPending && <p className="suave">Cargando el muro…</p>}
      {isError && (
        <p role="alert" className="aviso-error">
          El muro no se pudo cargar: {error.message}
        </p>
      )}
      {data?.map((mensaje) => (
        <Mensaje key={mensaje.id} mensaje={mensaje} />
      ))}
    </section>
  );
}
