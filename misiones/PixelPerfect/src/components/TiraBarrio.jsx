import { barrio, luces, luzDe } from "../datos/aforo.js";

// Tira con el aforo de varios gimnasios: flex-wrap para que las pastillas
// bajen de línea solas en móvil, sin media queries.
export default function TiraBarrio() {
  return (
    <section aria-labelledby="barrio-titulo" className="border-y border-linea bg-papel-hondo dark:border-linea-noche dark:bg-noche-alta">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-margen py-6 md:flex-row md:items-center md:gap-8 md:px-8">
        <h2 id="barrio-titulo" className="shrink-0 text-sm font-semibold">
          El barrio, ahora mismo
          <span className="block font-normal text-tinta-suave dark:text-niebla-suave">Ejemplo con datos simulados</span>
        </h2>
        <ul className="flex flex-wrap gap-2">
          {barrio.map((gimnasio) => {
            const luz = luzDe(gimnasio.aforo);
            return (
              <li
                key={gimnasio.nombre}
                className="flex items-center gap-2 rounded-full bg-papel px-3 py-1.5 text-sm ring-1 ring-linea dark:bg-noche dark:ring-linea-noche"
              >
                <span aria-hidden="true" className={`size-2.5 rounded-full ${luces[luz].lampara}`} />
                {gimnasio.nombre}
                <span className={`font-semibold tabular-nums ${luces[luz].texto}`}>
                  {gimnasio.aforo} %<span className="sr-only">, {luces[luz].nombre.toLowerCase()}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
