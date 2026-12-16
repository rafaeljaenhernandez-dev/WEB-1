"use client";
// Cliente porque usa hooks: useActionState (estado de la acción), useFormStatus
// (pending) y useState para el contador de caracteres en vivo.
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { firmar } from "@/app/visitas/actions";
import { estadoInicial } from "@/app/visitas/estado";

const MAX_MENSAJE = 200;

// useFormStatus solo funciona en un hijo del <form>
function BotonFirmar() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="rounded-lg bg-base px-5 py-2.5 font-semibold text-white transition hover:bg-slate-700 disabled:cursor-progress disabled:opacity-60"
    >
      {pending ? "Firmando…" : "Firmar"}
    </button>
  );
}

// Reto: el contador es lo único que necesita estado en vivo, así que es su propio componente
function CampoMensaje({ inicial }: { inicial: string }) {
  const [texto, setTexto] = useState(inicial);
  const restantes = MAX_MENSAJE - texto.length;
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium">Mensaje</span>
      <textarea
        name="mensaje"
        rows={3}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      <span className={restantes < 0 ? "text-xs text-red-600" : "text-xs text-slate-500"}>{restantes} caracteres restantes</span>
    </label>
  );
}

export default function FormularioVisita() {
  const [estado, accion] = useActionState(firmar, estadoInicial);
  // La key cambia tras cada envío: los campos se reinician con lo que devuelve la acción
  const claveEnvio = estado.envio;

  return (
    <form action={accion} className="space-y-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Tu nombre</span>
        {/* defaultValue con lo devuelto: si falla, no se pierde lo escrito */}
        <input
          key={`autor-${claveEnvio}`}
          name="autor"
          defaultValue={estado.campos?.autor ?? ""}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2"
        />
      </label>
      <CampoMensaje key={`mensaje-${claveEnvio}`} inicial={estado.campos?.mensaje ?? ""} />
      <div className="flex items-center gap-4">
        <BotonFirmar />
        {estado.mensaje && (
          <p role="status" className={estado.ok ? "font-semibold text-emerald-700" : "font-semibold text-red-600"}>
            {estado.mensaje}
          </p>
        )}
      </div>
    </form>
  );
}
