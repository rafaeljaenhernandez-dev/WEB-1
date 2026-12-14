import type { Metadata } from "next";
import Link from "next/link";
import TarjetaGimnasio from "@/components/TarjetaGimnasio";
import { esLuz, formatoHora, horaEnMadrid, luces, type Luz } from "@/lib/aforo";
import { leerGimnasios } from "@/lib/almacen";
import { cn } from "@/lib/cn";
import { clasesLuz, foco } from "@/lib/estilos";

export const metadata: Metadata = {
  title: "Gimnasios del barrio",
  description: "El aforo de los gimnasios del barrio, ahora, con un semáforo.",
};

const filtros: { valor: Luz | null; texto: string }[] = [
  { valor: null, texto: "Todos" },
  { valor: "verde", texto: luces.verde.nombre },
  { valor: "ambar", texto: luces.ambar.nombre },
  { valor: "rojo", texto: luces.rojo.nombre },
];

// /gimnasios?luz=verde: el filtro va en la URL (searchParams), así se puede
// compartir y funciona sin JavaScript. searchParams es una Promise (Next 15+).
export default async function PaginaGimnasios({
  searchParams,
}: {
  searchParams: Promise<{ luz?: string }>;
}) {
  const { luz } = await searchParams;
  const filtro = esLuz(luz) ? luz : null;

  const lista = await leerGimnasios();
  const visibles = filtro ? lista.filter((g) => g.luz === filtro) : lista;

  return (
    <main>
      <h1 className="titular text-4xl md:text-5xl">El barrio, ahora</h1>
      <p className="mt-3 text-tinta-suave dark:text-niebla-suave">
        Aforo a las {formatoHora(horaEnMadrid())} (hora de Madrid). Elige un gimnasio para verlo en directo.
      </p>

      <nav aria-label="Filtrar por luz" className="mt-6 flex flex-wrap gap-2">
        {filtros.map(({ valor, texto }) => {
          const activo = filtro === valor;
          return (
            <Link
              key={texto}
              href={valor ? `/gimnasios?luz=${valor}` : "/gimnasios"}
              aria-current={activo ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1 ring-tinta/20 ring-inset dark:ring-niebla/25",
                activo
                  ? "bg-tinta text-papel ring-tinta dark:bg-niebla dark:text-noche"
                  : "hover:bg-tinta/5 dark:hover:bg-niebla/10",
                foco,
              )}
            >
              {valor && <span aria-hidden="true" className={cn("size-2.5 rounded-full", clasesLuz[valor].lampara)} />}
              {texto}
            </Link>
          );
        })}
      </nav>

      {luz !== undefined && !filtro && (
        <p role="status" className="mt-4 text-sm text-rojo-oscuro dark:text-rojo">
          «{luz}» no es una luz del semáforo; te enseño todos los gimnasios.
        </p>
      )}

      {visibles.length === 0 ? (
        <p className="mt-10 rounded-pastilla bg-papel-hondo p-6 dark:bg-noche-alta">
          Ahora mismo ningún gimnasio está en {filtro ? luces[filtro].nombre.toLowerCase() : "esa luz"}.{" "}
          <Link href="/gimnasios" className="font-semibold underline underline-offset-4">
            Ver todos
          </Link>
        </p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibles.map((gimnasio) => (
            <li key={gimnasio.slug}>
              <TarjetaGimnasio gimnasio={gimnasio} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
