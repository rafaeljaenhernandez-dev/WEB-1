import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Comentarios from "@/components/Comentarios";
import { getComentarios } from "@/lib/comentarios";
import { capitalizar, getArticulo, getAutor, seccionDe } from "@/lib/gaceta";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const articulo = await getArticulo(id);
  if (!articulo) return { title: "Noticia no encontrada" };
  const titulo = capitalizar(articulo.title);
  return {
    title: titulo,
    description: articulo.body.slice(0, 150),
    openGraph: { title: titulo, description: articulo.body.slice(0, 150), type: "article" },
  };
}

// Bloque secundario en streaming: el artículo se ve ya y el autor llega después
async function FirmaAutor({ userId }: { userId: number }) {
  const autor = await getAutor(userId);
  return (
    <p className="text-sm text-stone-600">
      Por <strong>{autor.name}</strong>, corresponsal de {autor.company.name}
    </p>
  );
}

export default async function ArticuloPage({ params }: Props) {
  const { id } = await params;
  const articulo = await getArticulo(id);
  if (!articulo) notFound(); // la API dio 404: se pinta gaceta/not-found.tsx

  const comentarios = await getComentarios(id);

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link href="/gaceta" className="text-sm text-stone-500 hover:underline">
        ← Portada
      </Link>
      <p className="text-xs font-bold tracking-widest text-red-700 uppercase">{seccionDe(articulo)}</p>
      <h1 className="text-4xl leading-tight font-black md:text-5xl">{capitalizar(articulo.title)}</h1>
      <Suspense fallback={<p className="h-5 w-64 animate-pulse rounded bg-stone-200" />}>
        <FirmaAutor userId={articulo.userId} />
      </Suspense>
      <p className="text-xl leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:text-6xl first-letter:font-black">
        {capitalizar(articulo.body)}
      </p>
      <Comentarios articuloId={id} comentarios={comentarios} />
    </article>
  );
}
