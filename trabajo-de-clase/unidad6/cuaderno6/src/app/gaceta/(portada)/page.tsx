import Link from "next/link";
import { capitalizar, getArticulos, seccionDe } from "@/lib/gaceta";

export const metadata = { title: { absolute: "La Gaceta · Portada" } };

// Portada: Server Component con ISR (revalidate: 60 en getArticulos)
export default async function PortadaPage() {
  const [principal, ...resto] = await getArticulos();

  return (
    <div className="space-y-10">
      <Link href={`/gaceta/${principal.id}`} className="group block border-b border-stone-300 pb-8">
        <p className="text-xs font-bold tracking-widest text-red-700 uppercase">{seccionDe(principal)} · Portada</p>
        <h1 className="mt-2 text-4xl leading-tight font-black group-hover:underline md:text-5xl">{capitalizar(principal.title)}</h1>
        <p className="mt-4 max-w-3xl text-lg text-stone-700">{capitalizar(principal.body)}</p>
      </Link>

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {resto.map((articulo) => (
          <Link key={articulo.id} href={`/gaceta/${articulo.id}`} className="group border-t-2 border-stone-900 pt-3">
            <p className="text-xs font-bold tracking-widest text-red-700 uppercase">{seccionDe(articulo)}</p>
            <h2 className="mt-1 text-xl leading-snug font-bold group-hover:underline">{capitalizar(articulo.title)}</h2>
            <p className="mt-2 line-clamp-3 text-sm text-stone-600">{capitalizar(articulo.body)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
