import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { default: "La Gaceta", template: "%s · La Gaceta" },
  description: "La Gaceta de la Base: espacio, videojuegos, ciencia y música, cada semana.",
  openGraph: { siteName: "La Gaceta", type: "website" },
};

// Layout de sección: cabecera de periódico para toda /gaceta
export default function GacetaLayout({ children }: LayoutProps<"/gaceta">) {
  const hoy = new Intl.DateTimeFormat("es-ES", { dateStyle: "full" }).format(new Date());
  return (
    <div className="min-h-full bg-stone-100 font-serif text-stone-900">
      <header className="border-b-4 border-double border-stone-900 bg-stone-50">
        <div className="mx-auto max-w-5xl px-6 py-6 text-center">
          <p className="text-xs tracking-widest text-stone-500 uppercase">{hoy}</p>
          <Link href="/gaceta" className="mt-2 block text-5xl font-black tracking-tight md:text-6xl">
            La Gaceta
          </Link>
          <p className="mt-1 text-sm text-stone-600 italic">El periódico de la base · Espacio, juegos, ciencia y música</p>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-6 py-8">{children}</div>
    </div>
  );
}
