import Link from "next/link";
import type { EstadoAforo } from "@/lib/almacen";
import { luces } from "@/lib/aforo";
import { cn } from "@/lib/cn";
import { clasesLuz, foco } from "@/lib/estilos";
import { PuntoLuz, textoEstado } from "./Luz";

// Server Component: solo pinta. Toda la tarjeta es un enlace a la ficha.
export default function TarjetaGimnasio({ gimnasio }: { gimnasio: EstadoAforo }) {
  const colores = clasesLuz[gimnasio.luz ?? "apagado"];
  const consejo =
    gimnasio.estado === "sin-datos"
      ? "Sus tornos no responden."
      : gimnasio.luz
        ? luces[gimnasio.luz].consejo
        : "Abre a las 07:00.";

  return (
    <Link
      href={`/gimnasios/${gimnasio.slug}`}
      className={cn(
        "group flex h-full flex-col rounded-pastilla bg-white/60 p-5 ring-1 ring-linea transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-noche-alta dark:ring-linea-noche",
        foco,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold group-hover:underline group-hover:underline-offset-4">{gimnasio.nombre}</h2>
          <p className="text-sm text-tinta-suave dark:text-niebla-suave">
            {gimnasio.tipo} · {gimnasio.barrio}
          </p>
        </div>
        <PuntoLuz estado={gimnasio} className="mt-1.5 size-4" />
      </div>

      <p className={cn("titular mt-6 text-5xl tabular-nums", colores.texto)}>{textoEstado(gimnasio)}</p>
      <p className="mt-2 text-sm font-semibold">{consejo}</p>

      {gimnasio.dentro !== null && gimnasio.estado === "abierto" && (
        <p className="mt-auto pt-4 text-sm text-tinta-suave tabular-nums dark:text-niebla-suave">
          {gimnasio.dentro} de {gimnasio.plazas} personas dentro
        </p>
      )}
    </Link>
  );
}
