"use client";

// Client Component, y es la única parte de la ficha que lo es. Lo necesita por:
// - useState: el aforo cambia sin recargar la página;
// - useEffect + setInterval: pregunta al API propio cada 5 segundos;
// - onClick: los botones del torno mandan un POST al API;
// - useRouter: tras cada paso, refresca los datos del servidor (la barra lateral).
// La página (servidor) le pasa el primer estado ya leído, así que llega pintado
// en el HTML y no hay un "Cargando…" inicial. Solo cruzan la frontera datos
// serializables (texto, números, null); las funciones se definen aquí dentro.
// Solo importa tipos del almacén (import type): el almacén no llega al navegador.

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { FichaGimnasio, PasoPorTorno } from "@/lib/almacen";
import type { Movimiento } from "@/lib/aforo";
import { clasesBoton } from "@/lib/estilos";
import SemaforoGrande from "./SemaforoGrande";

const CADA_MS = 5000;

const formatoReloj = (iso: string) =>
  new Date(iso).toLocaleTimeString("es-ES", { timeZone: "Europe/Madrid" });

type Aviso = { tipo: "ok" | "error"; texto: string } | null;

export default function PanelEnVivo({ inicial }: { inicial: FichaGimnasio }) {
  const [ficha, setFicha] = useState(inicial);
  const [sinConexion, setSinConexion] = useState(false);
  const [aviso, setAviso] = useState<Aviso>(null);
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();

  const url = `/api/gimnasios/${inicial.slug}`;

  // Consulta periódica al API. La limpieza para el intervalo al salir de la
  // ficha; si no, seguiría preguntando por un gimnasio que ya no se ve.
  useEffect(() => {
    async function actualizar() {
      try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        setFicha(await respuesta.json());
        setSinConexion(false);
      } catch {
        setSinConexion(true);
      }
    }
    const id = setInterval(actualizar, CADA_MS);
    return () => clearInterval(id);
  }, [url]);

  async function pasarPorTorno(movimiento: Movimiento) {
    setEnviando(true);
    setAviso(null);
    try {
      const respuesta = await fetch(`${url}/torno`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ movimiento }),
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) {
        // 409 lleno o vacío, 503 tornos caídos…: el API ya manda el mensaje.
        setAviso({ tipo: "error", texto: datos.error });
        return;
      }
      const paso: PasoPorTorno = datos.paso;
      setFicha((actual) => ({ ...actual, ...datos.estado, ultimosPasos: [paso, ...actual.ultimosPasos].slice(0, 5) }));
      setAviso({ tipo: "ok", texto: movimiento === "entrada" ? "Ha entrado una persona." : "Ha salido una persona." });
      // La barra lateral es del layout de /gimnasios, que no se vuelve a
      // renderizar solo. refresh() pide otra vez al servidor los Server
      // Components de la ruta (layout incluido) sin perder este estado.
      router.refresh();
    } catch {
      setAviso({ tipo: "error", texto: "No hemos podido hablar con el torno. Revisa la conexión." });
    } finally {
      setEnviando(false);
    }
  }

  const abierto = ficha.estado === "abierto";

  return (
    <section
      aria-label="Aforo ahora"
      className="rounded-pastilla bg-noche p-6 text-niebla shadow-2xl shadow-noche/30 ring-1 ring-linea-noche sm:p-8 dark:bg-noche-alta"
    >
      <div className="flex items-center justify-between gap-3 text-xs text-niebla-suave">
        <span className="flex items-center gap-2 font-semibold">
          <span aria-hidden="true" className={sinConexion ? "size-2 rounded-full bg-apagado" : "size-2 animate-pulse rounded-full bg-verde"} />
          {sinConexion ? "Sin conexión, reintentando" : "En directo"}
        </span>
        <span className="tabular-nums">Actualizado a las {formatoReloj(ficha.actualizado)}</span>
      </div>

      {/* aria-live: un lector de pantalla anuncia el aforo cuando cambia. */}
      <div className="mt-6" aria-live="polite">
        <SemaforoGrande estado={ficha} />
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-linea-noche pt-5 text-sm">
        <div>
          <dt className="text-niebla-suave">Ahora dentro</dt>
          <dd className="mt-1 font-semibold tabular-nums">
            {ficha.dentro ?? 0} de {ficha.plazas}
          </dd>
        </div>
        <div>
          <dt className="text-niebla-suave">Últimos pasos por el torno</dt>
          <dd className="mt-1">
            {ficha.ultimosPasos.length === 0 ? (
              <span className="text-niebla-suave">Ninguno todavía</span>
            ) : (
              <ul className="space-y-0.5 tabular-nums">
                {ficha.ultimosPasos.map((paso) => (
                  <li key={paso.id}>
                    {paso.movimiento === "entrada" ? "↘ Entra" : "↗ Sale"} · {formatoReloj(paso.fecha)}
                  </li>
                ))}
              </ul>
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-6 border-t border-linea-noche pt-5">
        <p className="text-sm text-niebla-suave">
          Simulador del torno: cada botón manda un <code>POST</code> al API, como haría el torno real.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={enviando || !abierto}
            onClick={() => pasarPorTorno("entrada")}
            className={clasesBoton("primario", "px-5 text-sm")}
          >
            Entra alguien
          </button>
          <button
            type="button"
            disabled={enviando || !abierto}
            onClick={() => pasarPorTorno("salida")}
            className={clasesBoton("secundario", "px-5 text-sm text-niebla ring-niebla/30 hover:bg-niebla/10")}
          >
            Sale alguien
          </button>
        </div>
        <p role="status" className={aviso?.tipo === "error" ? "mt-3 min-h-5 text-sm font-semibold text-rojo" : "mt-3 min-h-5 text-sm text-niebla-suave"}>
          {!abierto ? "El gimnasio está cerrado: abre a las 07:00." : aviso?.texto}
        </p>
      </div>
    </section>
  );
}
