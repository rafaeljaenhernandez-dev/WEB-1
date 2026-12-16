import { cn } from "./cn.js";
import Spinner from "./Spinner.jsx";

// Patrón de variantes: cada opción es una cadena completa de clases
const VARIANTES = {
  solido: "bg-aurora-600 text-white shadow-sm hover:bg-aurora-700",
  contorno: "border border-aurora-600 text-aurora-700 hover:bg-aurora-50 dark:text-aurora-300 dark:hover:bg-aurora-700/20",
  fantasma: "text-aurora-700 hover:bg-aurora-100 dark:text-aurora-300 dark:hover:bg-aurora-700/20",
  peligro: "bg-red-600 text-white shadow-sm hover:bg-red-700",
};

const TAMANOS = {
  sm: "gap-1.5 px-3 py-1.5 text-sm",
  md: "gap-2 px-4 py-2 text-base",
  lg: "gap-2.5 px-6 py-3 text-lg",
};

export default function Boton({ variante = "solido", tamano = "md", cargando = false, disabled, className, children, ...resto }) {
  return (
    <button
      disabled={disabled || cargando}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-lg font-semibold transition",
        "focus-visible:ring-2 focus-visible:ring-aurora-400 focus-visible:ring-offset-2 focus-visible:outline-hidden dark:focus-visible:ring-offset-slate-950",
        "disabled:cursor-not-allowed disabled:opacity-50",
        VARIANTES[variante],
        TAMANOS[tamano],
        className,
      )}
      {...resto}
    >
      {cargando && <Spinner />}
      {children}
    </button>
  );
}
