import Link from "next/link";
import type { Producto } from "@/lib/bazar";

const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

export default function TarjetaProducto({ producto }: { producto: Producto }) {
  return (
    <Link
      href={`/bazar/${producto.id}`}
      className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image queda fuera de la misión */}
      <img src={producto.thumbnail} alt={producto.title} className="h-40 w-full bg-slate-100 object-contain" />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="font-semibold">{producto.title}</h2>
        <p className="text-xs text-slate-500 capitalize">{producto.category}</p>
        <p className="mt-auto pt-2 text-lg font-bold text-acento">{euros.format(producto.price)}</p>
      </div>
    </Link>
  );
}
