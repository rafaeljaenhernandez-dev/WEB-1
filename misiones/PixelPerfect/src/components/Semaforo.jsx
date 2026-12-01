import { curvaDelDia, formatoHora, luces, luzDe } from "../datos/aforo.js";

export default function Semaforo() {
  return (
    <section id="semaforo" className="bg-papel-hondo dark:bg-noche-alta">
      <div className="mx-auto max-w-6xl px-margen py-seccion md:px-8 lg:py-seccion-grande">
        <h2 className="titular text-4xl md:text-6xl">Tres colores. Cero dudas.</h2>

        {/* Leyenda: una columna en móvil y tres desde sm (640 px). */}
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {Object.entries(luces).map(([clave, luz]) => (
            <li key={clave} className="flex items-start gap-4">
              <span aria-hidden="true" className={`mt-1 size-8 shrink-0 rounded-full ring-4 ring-tinta/10 dark:ring-niebla/10 ${luz.lampara}`} />
              <p>
                <span className={`block text-xl font-bold ${luz.texto}`}>{luz.nombre}</span>
                <span className="block text-tinta-suave dark:text-niebla-suave">{luz.rango}</span>
                <span className="block font-semibold">{luz.consejo}</span>
              </p>
            </li>
          ))}
        </ul>

        {/* La curva: una rejilla de 17 columnas, una por hora de 7:00 a 23:00.
            Cada barra mide su aforo en % de la altura (style, porque es un dato). */}
        <figure className="mt-14 rounded-pastilla bg-papel p-4 ring-1 ring-linea sm:p-8 dark:bg-noche dark:ring-linea-noche">
          <ol className="grid h-56 grid-cols-17 items-end gap-1 sm:gap-2 md:h-72">
            {curvaDelDia.map(({ hora, aforo }) => {
              const luz = luzDe(aforo);
              return (
                <li key={hora} className="flex h-full flex-col justify-end gap-2">
                  <span className={`rounded-t-md ${luces[luz].lampara}`} style={{ height: `${aforo}%` }} />
                  <span
                    aria-hidden="true"
                    className={`text-center text-xs text-tinta-suave tabular-nums dark:text-niebla-suave ${hora % 2 === 0 ? "invisible sm:visible" : ""}`}
                  >
                    {String(hora).padStart(2, "0")}
                  </span>
                  <span className="sr-only">
                    {formatoHora(hora)}: {aforo} %, {luces[luz].nombre.toLowerCase()}
                  </span>
                </li>
              );
            })}
          </ol>
          <figcaption className="mt-5 text-sm text-tinta-suave dark:text-niebla-suave">
            Un día entre semana en un gimnasio de 200 plazas (datos simulados). A las 19:00 y a las 20:00, rojo; por
            la mañana sobra sitio.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
