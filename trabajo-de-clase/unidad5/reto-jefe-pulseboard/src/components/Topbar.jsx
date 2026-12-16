import Boton from "./aurora/Boton.jsx";

export default function Topbar({ titulo, oscuro, onTema }) {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-4 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur sm:px-8 dark:border-borde-noche dark:bg-noche/80">
      <h1 className="font-display text-lg font-bold sm:text-xl">{titulo}</h1>
      <div className="ml-auto hidden flex-1 justify-end md:flex">
        <input
          type="search"
          placeholder="Buscar…"
          aria-label="Buscar (decorativo)"
          className="w-full max-w-xs rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm focus-visible:ring-2 focus-visible:ring-aurora-300 focus-visible:outline-hidden dark:border-borde-noche dark:bg-noche-alta"
        />
      </div>
      <Boton
        variante="fantasma"
        tamano="sm"
        onClick={onTema}
        className="ml-auto md:ml-0"
        aria-label={oscuro ? "Pasar a tema claro" : "Pasar a tema oscuro"}
      >
        {oscuro ? "☀️" : "🌙"}
      </Boton>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-aurora-600 text-sm font-semibold text-white ring-2 ring-white dark:ring-noche">
        RJ
      </span>
    </header>
  );
}
