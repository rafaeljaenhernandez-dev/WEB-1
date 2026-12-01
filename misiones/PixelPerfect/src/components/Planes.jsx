import { IconoCheck } from "./Iconos.jsx";

// Dos columnas desde md: dos ofertas que se comparan una al lado de la otra.
// No son tarjetas gemelas: la cadena va en oscuro y el barrio en claro con borde.
export default function Planes() {
  return (
    <section id="planes" className="mx-auto max-w-6xl px-margen pb-seccion md:px-8 lg:pb-seccion-grande">
      <h2 className="titular max-w-3xl text-4xl md:text-6xl">Un motor. Dos formas de tenerlo.</h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="flex flex-col rounded-pastilla bg-noche p-7 text-niebla sm:p-10 dark:bg-noche-alta dark:ring-1 dark:ring-linea-noche">
          <h3 className="text-lg text-niebla-suave">¿Tienes una cadena con app?</h3>
          <p className="titular mt-2 text-4xl">Te damos el módulo.</p>
          <p className="mt-4 text-niebla-suave">
            Un widget y una API que tu equipo integra en tu propia app. Tus socios ven el aforo de cada sede sin salir de
            tu marca.
          </p>
          <ul className="mt-6 space-y-3">
            {["Widget del semáforo listo para integrar", "API con el aforo de cada sede", "Licencia mensual con soporte"].map(
              (punto) => (
                <li key={punto} className="flex gap-3">
                  <IconoCheck className="size-6 shrink-0 text-verde" />
                  {punto}
                </li>
              ),
            )}
          </ul>
        </article>

        <article className="flex flex-col rounded-pastilla p-7 ring-2 ring-verde-oscuro ring-inset sm:p-10 dark:ring-verde">
          <h3 className="text-lg text-tinta-suave dark:text-niebla-suave">¿Tienes un gimnasio de barrio?</h3>
          <p className="titular mt-2 text-4xl">Te hacemos la app.</p>
          <p className="mt-4 text-tinta-suave dark:text-niebla-suave">
            Sin equipo técnico y sin líos: tú pones los tornos y nosotros la app con tu nombre, tus colores y el aforo en
            directo.
          </p>
          <ul className="mt-6 space-y-3">
            {["App y web con tu marca", "Conexión con tus tornos", "Cuota mensual con soporte y mantenimiento"].map((punto) => (
              <li key={punto} className="flex gap-3">
                <IconoCheck className="size-6 shrink-0 text-verde-oscuro dark:text-verde" />
                {punto}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <p className="mt-10 max-w-2xl text-lg">
        <strong>Contamos entradas, no personas:</strong>{" "}
        <span className="text-tinta-suave dark:text-niebla-suave">sin nombres, sin cámaras y sin datos personales.</span>
      </p>
    </section>
  );
}
