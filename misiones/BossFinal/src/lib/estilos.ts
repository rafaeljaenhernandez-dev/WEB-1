import { cn } from "./cn";

// Clases del botón de AforoYa (las de la M5). En la M5 Boton era un
// componente que podía ser <a> o <button>; aquí los enlaces son <Link>
// de next/link, así que comparto las clases y cada sitio usa su etiqueta.
const variantes = {
  primario:
    "bg-verde text-noche shadow-lg shadow-verde-oscuro/25 hover:bg-verde-claro active:translate-y-px",
  secundario:
    "text-tinta ring-1 ring-tinta/25 ring-inset hover:bg-tinta/5 dark:text-niebla dark:ring-niebla/30 dark:hover:bg-niebla/10",
};

export function clasesBoton(variante: keyof typeof variantes = "primario", extra?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-semibold transition duration-200 ease-salida",
    "disabled:cursor-not-allowed disabled:opacity-50",
    foco,
    variantes[variante],
    extra,
  );
}

// El foco visible, igual en todos los controles.
export const foco =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-verde-oscuro dark:focus-visible:outline-verde";

// Clases de cada luz, escritas enteras: Tailwind solo genera las clases que
// encuentra literalmente en el código (`bg-${luz}` no saldría nunca).
// "apagado" es para cerrado o sin datos. brillo: color puro, para fondos oscuros.
export const clasesLuz = {
  verde: { lampara: "bg-verde", texto: "text-verde-oscuro dark:text-verde", brillo: "text-verde" },
  ambar: { lampara: "bg-ambar", texto: "text-ambar-oscuro dark:text-ambar", brillo: "text-ambar" },
  rojo: { lampara: "bg-rojo", texto: "text-rojo-oscuro dark:text-rojo", brillo: "text-rojo" },
  apagado: { lampara: "bg-apagado", texto: "text-tinta-suave dark:text-niebla-suave", brillo: "text-niebla-suave" },
};
