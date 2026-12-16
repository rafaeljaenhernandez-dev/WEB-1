import type { Metadata } from "next";
import EnlaceActivo from "@/components/EnlaceActivo";

export const metadata: Metadata = {
  title: { default: "Portfolio", template: "%s · Portfolio" },
  description: "Portfolio de proyectos web de Programación Web I.",
};

// Layout de sección: envuelve solo /portfolio/*. Es Server Component;
// lo único cliente es cada EnlaceActivo (la hoja).
export default function PortfolioLayout({ children }: LayoutProps<"/portfolio">) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <p className="text-xl font-bold">🧑‍🚀 Mi portfolio</p>
        <nav className="flex gap-5 text-sm">
          <EnlaceActivo href="/portfolio">Inicio</EnlaceActivo>
          <EnlaceActivo href="/portfolio/proyectos">Proyectos</EnlaceActivo>
          <EnlaceActivo href="/portfolio/contacto">Contacto</EnlaceActivo>
        </nav>
      </header>
      {children}
    </div>
  );
}
