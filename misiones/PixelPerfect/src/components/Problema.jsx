import { encuesta } from "../datos/aforo.js";

export default function Problema() {
  return (
    <section id="problema" className="mx-auto max-w-6xl px-margen py-seccion md:px-8 lg:py-seccion-grande">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="titular text-4xl md:text-6xl">Llegan. Esperan. Se van.</h2>
          <p className="mt-5 max-w-md text-lg text-tinta-suave dark:text-niebla-suave">
            A las siete de la tarde tus socios no saben cuánta gente hay en la sala hasta que cruzan el torno. Para
            entonces ya es tarde: colas en cada máquina.
          </p>
        </div>

        <figure className="lg:col-span-7">
          <ul className="divide-y divide-linea border-y border-linea dark:divide-linea-noche dark:border-linea-noche">
            {encuesta.map((dato) => (
              <li key={dato.cifra} className="flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="titular w-44 shrink-0 text-5xl whitespace-nowrap tabular-nums text-rojo-oscuro md:text-6xl dark:text-rojo">
                  {dato.cifra} %
                </span>
                <span className="text-lg md:text-xl">{dato.frase}</span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-4 text-sm text-tinta-suave dark:text-niebla-suave">
            Encuesta de AforoYa a 20 personas que entrenan, octubre de 2026.
          </figcaption>
        </figure>
      </div>

      <p className="titular mt-16 max-w-4xl text-3xl md:mt-24 md:text-5xl">
        Y no es culpa de nadie: <span className="text-verde-oscuro dark:text-verde">nadie ve lo que pasa dentro.</span>
      </p>
    </section>
  );
}
