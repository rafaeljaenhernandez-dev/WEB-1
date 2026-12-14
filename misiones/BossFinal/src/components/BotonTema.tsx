"use client";

// Client Component: necesita onClick y localStorage, que no existen en el
// servidor. Es una hoja pequeña de la cabecera; el resto es servidor.
import { foco } from "@/lib/estilos";
import { cn } from "@/lib/cn";
import { IconoLuna, IconoSol } from "./Iconos";

export default function BotonTema() {
  // Sin useState: el tema vive en la clase .dark de <html> (la pone el script
  // del layout antes de pintar). Qué icono se ve lo decide el CSS con dark:,
  // así el HTML del servidor y el del navegador coinciden siempre.
  function alternar() {
    const oscuro = document.documentElement.classList.toggle("dark");
    localStorage.setItem("aforoya-tema", oscuro ? "oscuro" : "claro");
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label="Cambiar entre tema claro y oscuro"
      className={cn(
        "grid size-11 place-items-center rounded-full ring-1 ring-tinta/20 ring-inset transition-colors hover:bg-tinta/5 dark:ring-niebla/25 dark:hover:bg-niebla/10",
        foco,
      )}
    >
      <IconoLuna className="size-5 dark:hidden" />
      <IconoSol className="hidden size-5 dark:block" />
    </button>
  );
}
