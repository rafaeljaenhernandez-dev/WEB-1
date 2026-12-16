import Link from "next/link";
import { getOfertaDelDia } from "@/lib/bazar";

// Server Component asíncrono y lento: va dentro de <Suspense>, así la rejilla
// llega primero y la oferta después, en streaming.
export default async function OfertaDelDia() {
  const oferta = await getOfertaDelDia();
  return (
    <Link
      href={`/bazar/${oferta.id}`}
      className="flex items-center gap-4 rounded-xl bg-linear-to-r from-orange-500 to-rose-500 p-4 text-white shadow"
    >
      <span className="text-3xl">🔥</span>
      <div>
        <p className="text-xs font-semibold tracking-wide uppercase opacity-90">Oferta del día</p>
        <p className="font-bold">
          {oferta.title} · −{Math.round(oferta.discountPercentage)} %
        </p>
      </div>
    </Link>
  );
}
