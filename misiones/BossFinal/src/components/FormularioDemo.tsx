"use client";

// Client Component: useActionState y useFormStatus son hooks y solo existen en
// el cliente. La lógica (validar y guardar) es la Server Action pedirDemo; este
// componente solo enseña el estado que ella devuelve.

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { pedirDemo } from "@/app/demo/acciones";
import { cn } from "@/lib/cn";
import { clasesBoton, foco } from "@/lib/estilos";
import { estadoDemoInicial, type EstadoDemo } from "@/lib/esquemaDemo";

const claseCampo = cn(
  "mt-1 block min-h-11 w-full rounded-xl border border-linea bg-white px-3 py-2 text-tinta",
  "aria-invalid:border-rojo-oscuro dark:border-linea-noche dark:bg-noche dark:text-niebla dark:aria-invalid:border-rojo",
  foco,
);

function MensajeError({ id, errores }: { id: string; errores?: string[] }) {
  if (!errores?.length) return null;
  return (
    <p id={id} className="mt-1 text-sm font-semibold text-rojo-oscuro dark:text-rojo">
      {errores[0]}
    </p>
  );
}

// Tiene que ser hijo del <form>: useFormStatus lee el formulario que lo contiene.
function BotonEnviar() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={clasesBoton("primario")}>
      {pending ? "Enviando…" : "Pedir la demo"}
    </button>
  );
}

export default function FormularioDemo() {
  const [estado, accion] = useActionState<EstadoDemo, FormData>(pedirDemo, estadoDemoInicial);
  const { errores, valores } = estado;

  // Atributos de accesibilidad de cada campo: marcado si tiene error y
  // enlazado con su mensaje para que el lector de pantalla lo lea.
  const a11y = (campo: keyof EstadoDemo["errores"]) => ({
    "aria-invalid": errores[campo] ? true : undefined,
    "aria-describedby": errores[campo] ? `error-${campo}` : undefined,
  });

  return (
    // noValidate: la validación es la de Zod en el servidor, con nuestros mensajes.
    <form action={accion} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="gimnasio" className="text-sm font-semibold">
          Nombre del gimnasio
        </label>
        <input id="gimnasio" name="gimnasio" defaultValue={valores.gimnasio} className={claseCampo} {...a11y("gimnasio")} />
        <MensajeError id="error-gimnasio" errores={errores.gimnasio} />
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-semibold">
          Email de contacto
        </label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={valores.email} className={claseCampo} {...a11y("email")} />
        <MensajeError id="error-email" errores={errores.email} />
      </div>

      <div>
        <label htmlFor="plazas" className="text-sm font-semibold">
          Plazas (aforo máximo)
        </label>
        <input id="plazas" name="plazas" type="number" inputMode="numeric" defaultValue={valores.plazas} className={claseCampo} {...a11y("plazas")} />
        <MensajeError id="error-plazas" errores={errores.plazas} />
      </div>

      <fieldset className="sm:col-span-2" {...a11y("tornos")}>
        <legend className="text-sm font-semibold">¿Tu gimnasio tiene tornos en la entrada?</legend>
        <div className="mt-2 flex gap-3">
          {[
            { valor: "si", texto: "Sí" },
            { valor: "no", texto: "No, todavía no" },
          ].map(({ valor, texto }) => (
            <label key={valor} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 ring-1 ring-tinta/20 ring-inset has-checked:bg-tinta has-checked:text-papel dark:ring-niebla/25 dark:has-checked:bg-niebla dark:has-checked:text-noche">
              <input type="radio" name="tornos" value={valor} defaultChecked={valores.tornos === valor} className="accent-verde" />
              {texto}
            </label>
          ))}
        </div>
        <MensajeError id="error-tornos" errores={errores.tornos} />
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="mensaje" className="text-sm font-semibold">
          Algo que debamos saber <span className="font-normal text-tinta-suave dark:text-niebla-suave">(opcional)</span>
        </label>
        <textarea id="mensaje" name="mensaje" rows={3} defaultValue={valores.mensaje} className={claseCampo} {...a11y("mensaje")} />
        <MensajeError id="error-mensaje" errores={errores.mensaje} />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <BotonEnviar />
        <p
          role="status"
          className={cn("text-sm font-semibold", estado.ok ? "text-verde-oscuro dark:text-verde" : "text-rojo-oscuro dark:text-rojo")}
        >
          {estado.mensaje}
        </p>
      </div>
    </form>
  );
}
