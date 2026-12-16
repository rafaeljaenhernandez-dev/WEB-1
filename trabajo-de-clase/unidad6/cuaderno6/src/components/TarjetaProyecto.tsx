// Reto: tarjeta reutilizable. Server Component (sin directiva): solo pinta props.
import Link from "next/link";
import type { Proyecto } from "@/lib/proyectos";

export default function TarjetaProyecto({ proyecto }: { proyecto: Proyecto }) {
  return (
    <Link
      href={`/portfolio/proyectos/${proyecto.slug}`}
      className="group flex flex-col gap-3 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-acento"
    >
      <h2 className="text-lg font-semibold group-hover:text-acento">{proyecto.titulo}</h2>
      <p className="flex-1 text-sm text-slate-600">{proyecto.resumen}</p>
      <div className="flex flex-wrap gap-1.5">
        {proyecto.tecnologias.map((tecnologia) => (
          <span key={tecnologia} className="rounded-full bg-orange-50 px-2 py-0.5 text-xs text-orange-700">
            {tecnologia}
          </span>
        ))}
      </div>
    </Link>
  );
}
