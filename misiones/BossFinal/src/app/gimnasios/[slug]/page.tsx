import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CurvaDelDia from "@/components/CurvaDelDia";
import PanelEnVivo from "@/components/PanelEnVivo";
import TiempoAhora from "@/components/TiempoAhora";
import { formatoHora } from "@/lib/aforo";
import { leerGimnasio } from "@/lib/almacen";
import { gimnasios } from "@/lib/gimnasios";

type Props = { params: Promise<{ slug: string }> };

// Título y descripción propios de cada gimnasio (SEO). Salen del catálogo,
// que no falla nunca; el aforo, que sí puede fallar, lo lee la página.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const gimnasio = gimnasios.find((g) => g.slug === slug);
  if (!gimnasio) return { title: "Gimnasio no encontrado" };
  return {
    title: `${gimnasio.nombre}, aforo en directo`,
    description: `${gimnasio.tipo} en ${gimnasio.barrio}. ${gimnasio.descripcion}`,
  };
}

// Ruta dinámica /gimnasios/[slug]. Server Component async: los datos se leen
// en el servidor, sin useEffect. params es una Promise (Next.js 15+).
export default async function FichaGimnasio({ params }: Props) {
  const { slug } = await params;

  // null → no existe → notFound() pinta not-found.tsx con un 404.
  // Si los tornos no responden, leerGimnasio lanza un error → error.tsx.
  const ficha = await leerGimnasio(slug);
  if (!ficha) notFound();

  return (
    <main>
      <p className="text-sm font-semibold text-tinta-suave dark:text-niebla-suave">
        {ficha.tipo} · {ficha.barrio}
      </p>
      <h1 className="titular mt-1 text-4xl md:text-6xl">{ficha.nombre}</h1>
      <p className="mt-3 max-w-2xl text-tinta-suave dark:text-niebla-suave">
        {ficha.direccion}. {ficha.descripcion}
      </p>

      <div className="mt-8 grid gap-6 xl:grid-cols-5">
        {/* La única hoja de cliente de la ficha: el resto es servidor. */}
        <div className="xl:col-span-3">
          {/* key: al pasar a otro gimnasio, panel nuevo (si no, useState guardaría el anterior). */}
          <PanelEnVivo key={ficha.slug} inicial={ficha} />
        </div>

        <section aria-labelledby="titulo-tiempo" className="rounded-pastilla bg-papel-hondo p-6 xl:col-span-2 dark:bg-noche-alta">
          <h2 id="titulo-tiempo" className="text-sm font-bold tracking-widest text-tinta-suave uppercase dark:text-niebla-suave">
            El tiempo en Madrid
          </h2>
          <div className="mt-3">
            <Suspense fallback={<p className="animate-pulse text-sm">Consultando el tiempo…</p>}>
              <TiempoAhora />
            </Suspense>
          </div>
        </section>
      </div>

      <section aria-labelledby="titulo-curva" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="titulo-curva" className="titular text-3xl">
            Un día normal
          </h2>
          <p className="text-sm font-semibold">
            {ficha.proximaTranquila !== null
              ? `Próxima hora tranquila: ${formatoHora(ficha.proximaTranquila)}`
              : "Hoy ya no hay más horas tranquilas"}
          </p>
        </div>
        <div className="mt-6">
          <CurvaDelDia curva={ficha.curva} horaActual={ficha.horaActual} />
        </div>
      </section>
    </main>
  );
}
