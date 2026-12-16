"use client";
// La hoja cliente de La Gaceta: necesita useActionState y useFormStatus (hooks).
// La lista de comentarios llega por props desde el servidor.
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { comentar, type EstadoComentario } from "@/app/gaceta/[id]/acciones";
import type { Comentario } from "@/lib/comentarios";

const formatoFecha = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeStyle: "short" });
const estadoInicial: EstadoComentario = { ok: false, mensaje: "", envio: 0 };

function BotonPublicar() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="border-2 border-stone-900 bg-stone-900 px-4 py-2 font-bold text-stone-50 transition hover:bg-stone-700 disabled:cursor-progress disabled:opacity-60"
    >
      {pending ? "Publicando…" : "Publicar comentario"}
    </button>
  );
}

export default function Comentarios({ articuloId, comentarios }: { articuloId: string; comentarios: Comentario[] }) {
  const [estado, accion] = useActionState(comentar.bind(null, articuloId), estadoInicial);

  return (
    <section className="space-y-6 border-t-2 border-stone-900 pt-6">
      <h2 className="text-2xl font-black">
        {comentarios.length} {comentarios.length === 1 ? "comentario" : "comentarios"}
      </h2>

      <ul className="space-y-4">
        {comentarios.map((comentario) => (
          <li key={comentario.id} className="border-l-4 border-stone-400 pl-4">
            <p>{comentario.texto}</p>
            <p className="mt-1 text-sm text-stone-500">
              {comentario.autor} · {formatoFecha.format(new Date(comentario.fecha))}
            </p>
          </li>
        ))}
      </ul>

      <form key={estado.envio} action={accion} className="space-y-3 font-sans">
        <input
          name="autor"
          placeholder="Tu nombre"
          defaultValue={estado.campos?.autor}
          className="w-full border border-stone-400 bg-white px-3 py-2"
        />
        <textarea
          name="texto"
          rows={3}
          placeholder="¿Qué te ha parecido?"
          defaultValue={estado.campos?.texto}
          className="w-full border border-stone-400 bg-white px-3 py-2"
        />
        <div className="flex flex-wrap items-center gap-4">
          <BotonPublicar />
          {estado.mensaje && (
            <p role="status" className={estado.ok ? "font-semibold text-emerald-700" : "font-semibold text-red-700"}>
              {estado.mensaje}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
