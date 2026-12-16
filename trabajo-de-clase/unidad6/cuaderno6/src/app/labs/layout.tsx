import Link from "next/link";

// 1.2 El ala de laboratorios: layout anidado. Solo envuelve /labs/*, así que el
// aside no aparece en /mision, y al cambiar de experimento no se vuelve a montar
// (los layouts se conservan entre navegaciones: no parpadea).
const EXPERIMENTOS = [
  { href: "/labs/colores", texto: "🎨 Colores" },
  { href: "/labs/tipografia", texto: "🔤 Tipografía" },
];

export default function LabsLayout({ children }: LayoutProps<"/labs">) {
  return (
    <div className="flex min-h-full">
      <aside className="w-48 shrink-0 border-r border-slate-200 bg-white p-4">
        <p className="mb-3 text-xs font-semibold tracking-wide text-slate-500 uppercase">Laboratorios</p>
        <nav className="flex flex-col gap-1">
          {EXPERIMENTOS.map((experimento) => (
            <Link key={experimento.href} href={experimento.href} className="rounded-md px-3 py-2 text-sm hover:bg-slate-100">
              {experimento.texto}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="flex-1 p-8">{children}</section>
    </div>
  );
}
