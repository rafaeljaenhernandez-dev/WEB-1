import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Cuaderno 6 · Next.js",
    template: "%s · Cuaderno 6",
  },
  description: "Ejercicios de clase de la Unidad 6 de Programación Web I: Next.js con App Router.",
};

// 1.1 El mapa de tu base: la barra vive en el layout raíz, así sale en todas las páginas.
// <Link> navega en el cliente sin recargar el documento.
const ENLACES = [
  { href: "/", texto: "Inicio" },
  { href: "/mision", texto: "Misión" },
  { href: "/bitacora", texto: "Bitácora" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 antialiased">
        <nav className="flex flex-wrap items-center gap-1 bg-base px-6 py-3 text-sm text-slate-200">
          <span className="mr-4 font-bold text-white">🛰️ Base Next</span>
          {ENLACES.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="rounded-md px-3 py-1.5 transition hover:bg-white/10 hover:text-white"
            >
              {enlace.texto}
            </Link>
          ))}
        </nav>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
