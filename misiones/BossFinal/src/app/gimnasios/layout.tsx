import EnlaceLateral from "@/components/EnlaceLateral";
import { PuntoLuz, textoEstado } from "@/components/Luz";
import { leerGimnasios } from "@/lib/almacen";

// El aforo cambia a cada minuto y con cada paso por el torno: todo lo que
// cuelga de /gimnasios se renderiza en el servidor en cada petición (SSR).
export const dynamic = "force-dynamic";

// Layout anidado de /gimnasios: envuelve la lista y cada ficha. Al navegar
// entre gimnasios no se vuelve a montar, así que la barra lateral no
// parpadea ni pierde el scroll. Es un Server Component async que lee los datos.
export default async function LayoutGimnasios({ children }: { children: React.ReactNode }) {
  const lista = await leerGimnasios();

  return (
    <div className="mx-auto max-w-6xl px-margen py-8 md:px-8 lg:grid lg:grid-cols-[var(--spacing-lateral)_1fr] lg:gap-10">
      <aside aria-label="Gimnasios del barrio" className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-2 text-xs font-bold tracking-widest text-tinta-suave uppercase dark:text-niebla-suave">
          El barrio
        </p>
        {/* Móvil: una fila que se desliza. Desde lg: columna fija a la izquierda. */}
        <ul className="-mx-margen flex gap-1 overflow-x-auto px-margen pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
          <li>
            <EnlaceLateral href="/gimnasios">
              <span className="font-semibold">Todos</span>
            </EnlaceLateral>
          </li>
          {lista.map((gimnasio) => (
            <li key={gimnasio.slug}>
              <EnlaceLateral href={`/gimnasios/${gimnasio.slug}`}>
                <PuntoLuz estado={gimnasio} />
                <span className="flex-1">{gimnasio.nombre}</span>
                <span className="text-xs tabular-nums opacity-75">{textoEstado(gimnasio)}</span>
              </EnlaceLateral>
            </li>
          ))}
        </ul>
      </aside>

      <div className="mt-6 min-w-0 lg:mt-0">{children}</div>
    </div>
  );
}
