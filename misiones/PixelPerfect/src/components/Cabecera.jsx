import Boton from "./Boton.jsx";
import { IconoLuna, IconoSol } from "./Iconos.jsx";
import Marca from "./Marca.jsx";

const enlaces = [
  { href: "#problema", texto: "El problema" },
  { href: "#semaforo", texto: "El semáforo" },
  { href: "#como-funciona", texto: "Cómo funciona" },
  { href: "#planes", texto: "Para tu gimnasio" },
];

export default function Cabecera({ tema, alternarTema }) {
  const oscuro = tema === "oscuro";
  return (
    <header className="sticky top-0 z-10 border-b border-linea bg-papel/95 dark:border-linea-noche dark:bg-noche/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-margen py-3 md:px-8">
        <a href="#inicio" aria-label="AforoYa, ir al inicio" className="rounded-md focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-verde-oscuro dark:focus-visible:outline-verde">
          <Marca />
        </a>

        {/* El menú no cabe en una línea hasta lg (1024 px): antes solo el logo y los botones. */}
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-4">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  className="rounded-md px-2 py-2 text-sm whitespace-nowrap font-medium text-tinta-suave transition-colors hover:text-tinta focus-visible:outline-2 focus-visible:outline-verde-oscuro dark:text-niebla-suave dark:hover:text-niebla dark:focus-visible:outline-verde"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={alternarTema}
            aria-label={oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
            aria-pressed={oscuro}
            className="grid size-11 place-items-center rounded-full text-tinta ring-1 ring-tinta/20 ring-inset transition-colors hover:bg-tinta/5 focus-visible:outline-3 focus-visible:outline-verde-oscuro dark:text-niebla dark:ring-niebla/25 dark:hover:bg-niebla/10 dark:focus-visible:outline-verde"
          >
            {oscuro ? <IconoSol className="size-5" /> : <IconoLuna className="size-5" />}
          </button>
          <Boton href="#contacto" className="hidden px-5 text-sm whitespace-nowrap xs:inline-flex">
            Pide una demo
          </Boton>
        </div>
      </div>
    </header>
  );
}
