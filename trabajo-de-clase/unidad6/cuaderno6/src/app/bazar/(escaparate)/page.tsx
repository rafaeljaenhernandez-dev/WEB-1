import { Suspense } from "react";
import Link from "next/link";
import OfertaDelDia from "@/components/OfertaDelDia";
import TarjetaProducto from "@/components/TarjetaProducto";
import { getProductos } from "@/lib/bazar";

type Props = { searchParams: Promise<{ q?: string; orden?: string }> };

// Escaparate: Server Component sin useEffect ni 'use client'. Leer searchParams
// hace la ruta dinámica (cada búsqueda es distinta), que es justo lo que queremos;
// los fetch de dentro siguen usando su caché de 1 h.
export default async function EscaparatePage({ searchParams }: Props) {
  const { q = "", orden } = await searchParams;
  const productos = await getProductos(q);
  // Reto: ordenar por precio en el servidor sin mutar el array (toSorted)
  const lista = orden === "precio" ? productos.toSorted((a, b) => a.price - b.price) : productos;

  return (
    <div className="space-y-6">
      <Suspense fallback={<div className="h-20 animate-pulse rounded-xl bg-orange-100" />}>
        <OfertaDelDia />
      </Suspense>

      {/* Formulario GET clásico: sin JS, el navegador manda ?q=… y el servidor filtra */}
      <form action="/bazar" className="flex flex-wrap gap-2">
        <input
          name="q"
          defaultValue={q}
          placeholder="Busca: laptop, phone…"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2"
        />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="orden" value="precio" defaultChecked={orden === "precio"} /> Más baratos primero
        </label>
        <button className="rounded-lg bg-base px-4 py-2 font-semibold text-white">Buscar</button>
      </form>

      {q && (
        <p className="text-sm text-slate-500">
          {lista.length} resultados para «{q}» · <Link href="/bazar" className="underline">ver todo</Link>
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {lista.map((producto) => (
          <TarjetaProducto key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
}
