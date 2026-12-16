import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProyecto } from "@/lib/proyectos";

type Props = { params: Promise<{ slug: string }> };

// Un <title> distinto por proyecto, con description y Open Graph (reto)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = getProyecto(slug);
  if (!proyecto) return { title: "Proyecto no encontrado" };
  return {
    title: proyecto.titulo,
    description: proyecto.resumen,
    openGraph: { title: proyecto.titulo, description: proyecto.resumen, type: "article" },
  };
}

export default async function ProyectoPage({ params }: Props) {
  const { slug } = await params;
  const proyecto = getProyecto(slug);
  if (!proyecto) notFound(); // pinta el not-found.tsx más cercano con estado 404

  return (
    <article className="space-y-4">
      <Link href="/portfolio/proyectos" className="text-sm text-slate-500 hover:text-acento">
        ← Todos los proyectos
      </Link>
      <h1 className="text-4xl font-extrabold">{proyecto.titulo}</h1>
      <p className="text-slate-500">{proyecto.anio}</p>
      <p className="max-w-2xl text-lg">{proyecto.descripcion}</p>
      <ul className="flex flex-wrap gap-2">
        {proyecto.tecnologias.map((tecnologia) => (
          <li key={tecnologia} className="rounded-full bg-orange-50 px-3 py-1 text-sm text-orange-700">
            {tecnologia}
          </li>
        ))}
      </ul>
    </article>
  );
}
