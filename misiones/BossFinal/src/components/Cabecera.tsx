import Link from "next/link";
import { clasesBoton, foco } from "@/lib/estilos";
import { cn } from "@/lib/cn";
import BotonTema from "./BotonTema";
import Marca from "./Marca";

// Server Component: solo pinta enlaces. Lo interactivo (el tema) es BotonTema.
export default function Cabecera() {
  return (
    <header className="sticky top-0 z-20 border-b border-linea bg-papel/95 backdrop-blur dark:border-linea-noche dark:bg-noche/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-margen py-3 md:px-8">
        <Link href="/" aria-label="AforoYa, ir al inicio" className={cn("rounded-md", foco)}>
          <Marca />
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-2">
          <Link
            href="/gimnasios"
            className={cn(
              "rounded-md px-2 py-2 text-sm font-semibold text-tinta-suave hover:text-tinta dark:text-niebla-suave dark:hover:text-niebla",
              foco,
            )}
          >
            Gimnasios
          </Link>
          <BotonTema />
          <Link href="/demo" className={clasesBoton("primario", "hidden px-5 text-sm whitespace-nowrap xs:inline-flex")}>
            Pide una demo
          </Link>
        </nav>
      </div>
    </header>
  );
}
