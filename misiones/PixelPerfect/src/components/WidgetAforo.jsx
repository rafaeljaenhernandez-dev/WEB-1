import { useState } from "react";
import { aforoA, formatoHora, luces, luzDe, PLAZAS, proximaHoraTranquila } from "../datos/aforo.js";

// El widget que ven los socios. Siempre en oscuro, como en el móvil.
// Estado mínimo: solo la hora. El aforo y la luz se derivan de ella.
export default function WidgetAforo() {
  const [hora, setHora] = useState(19);
  const aforo = aforoA(hora);
  const luz = luzDe(aforo);
  const personas = Math.round((aforo / 100) * PLAZAS);

  return (
    <article
      aria-label="Ejemplo del widget de AforoYa"
      className="rounded-pastilla bg-noche p-6 text-niebla shadow-2xl shadow-noche/30 ring-1 ring-linea-noche sm:p-8 dark:bg-noche-alta"
    >
      <header className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Gimnasio Centro</h2>
        <span className="rounded-full bg-niebla/10 px-3 py-1 text-xs font-medium text-niebla-suave">Simulación</span>
      </header>

      <div className="mt-6 flex items-center gap-6" aria-live="polite">
        {/* El semáforo: la luz activa encendida y las otras apagadas. */}
        <div aria-hidden="true" className="flex flex-col gap-2 rounded-full bg-black/40 p-2">
          {Object.entries(luces).reverse().map(([clave, datos]) => (
            <span
              key={clave}
              className={`size-7 rounded-full transition-opacity duration-300 ${datos.lampara} ${clave === luz ? "opacity-100" : "opacity-15"}`}
            />
          ))}
        </div>

        <div>
          <p className="titular text-7xl tabular-nums sm:text-8xl">
            {aforo}
            <span className="text-4xl sm:text-5xl"> %</span>
          </p>
          <p className={`mt-2 text-xl font-bold ${luces[luz].brillo}`}>
            {luces[luz].nombre}. {luces[luz].consejo}
          </p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-linea-noche pt-5 text-sm">
        <div>
          <dt className="text-niebla-suave">Ahora dentro</dt>
          <dd className="mt-1 font-semibold tabular-nums">
            {personas} de {PLAZAS}
          </dd>
        </div>
        <div>
          <dt className="text-niebla-suave">Próxima hora tranquila</dt>
          <dd className="mt-1 font-semibold tabular-nums">{proximaHoraTranquila(hora)}</dd>
        </div>
      </dl>

      <div className="mt-6">
        <label htmlFor="hora" className="flex items-baseline justify-between text-sm text-niebla-suave">
          Mueve la hora
          <output htmlFor="hora" className="text-base font-semibold text-niebla tabular-nums">
            {formatoHora(hora)}
          </output>
        </label>
        <input
          id="hora"
          type="range"
          min="7"
          max="23"
          step="1"
          value={hora}
          onChange={(evento) => setHora(Number(evento.target.value))}
          className="mt-3 h-11 w-full cursor-pointer accent-verde"
        />
      </div>
    </article>
  );
}
