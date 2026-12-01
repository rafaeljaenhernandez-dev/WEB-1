import { cn } from "../lib/cn.js";

// Un solo botón con variantes por prop. Puede ser <a> o <button>.
const variantes = {
  primario:
    "bg-verde text-noche shadow-lg shadow-verde-oscuro/25 hover:bg-verde-claro active:translate-y-px",
  secundario:
    "text-tinta ring-1 ring-tinta/25 ring-inset hover:bg-tinta/5 dark:text-niebla dark:ring-niebla/30 dark:hover:bg-niebla/10",
};

export default function Boton({ como = "a", variante = "primario", className, children, ...resto }) {
  const Etiqueta = como;
  return (
    <Etiqueta
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-semibold transition duration-200 ease-salida",
        "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-verde-oscuro dark:focus-visible:outline-verde",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantes[variante],
        className,
      )}
      {...resto}
    >
      {children}
    </Etiqueta>
  );
}
