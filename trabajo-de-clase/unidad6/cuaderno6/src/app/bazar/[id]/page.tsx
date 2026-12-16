import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducto } from "@/lib/bazar";

type Props = { params: Promise<{ id: string }> };

const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

// Mismo fetch que la página: Next lo deduplica, solo hay una petición
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const producto = await getProducto(id);
  return producto ? { title: producto.title, description: producto.description } : { title: "Producto no encontrado" };
}

export default async function FichaPage({ params }: Props) {
  const { id } = await params;
  const producto = await getProducto(id);
  if (!producto) notFound();

  return (
    <article className="grid gap-8 md:grid-cols-2">
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image queda fuera de la misión */}
      <img src={producto.thumbnail} alt={producto.title} className="w-full rounded-2xl bg-white object-contain ring-1 ring-slate-200" />
      <div className="space-y-4">
        <Link href="/bazar" className="text-sm text-slate-500 hover:text-acento">
          ← Volver al escaparate
        </Link>
        <h1 className="text-3xl font-extrabold">{producto.title}</h1>
        <p className="text-slate-500 capitalize">
          {producto.brand ? `${producto.brand} · ` : ""}
          {producto.category}
        </p>
        <p className="text-lg">{producto.description}</p>
        <p className="text-3xl font-bold text-acento">{euros.format(producto.price)}</p>
        <p className="text-sm text-slate-600">
          ⭐ {producto.rating} · {producto.stock} en stock
        </p>
      </div>
    </article>
  );
}
