import { cn } from "./aurora/cn.js";
import { ENLACES } from "../datos/panel.js";

export default function Sidebar({ activo, onElegir }) {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-sidebar flex-col gap-8 border-r border-slate-200 bg-white px-4 py-6 lg:flex dark:border-borde-noche dark:bg-noche-alta">
      <p className="flex items-center gap-2 px-3 font-display text-xl font-extrabold">
        <span className="grid size-8 place-items-center rounded-lg bg-aurora-600 text-white">P</span>
        PulseBoard
      </p>
      <nav className="flex flex-col gap-1">
        {ENLACES.map((enlace) => (
          <a
            key={enlace.id}
            href={`#${enlace.id}`}
            onClick={() => onElegir(enlace.id)}
            aria-current={enlace.id === activo ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition",
              "hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-aurora-400 focus-visible:outline-hidden",
              "dark:text-slate-400 dark:hover:bg-noche dark:hover:text-white",
              enlace.id === activo && "bg-aurora-50 text-aurora-700 dark:bg-aurora-700/20 dark:text-aurora-200",
            )}
          >
            <span aria-hidden="true" className="transition group-hover:scale-110">
              {enlace.icono}
            </span>
            {enlace.texto}
          </a>
        ))}
      </nav>
    </aside>
  );
}
