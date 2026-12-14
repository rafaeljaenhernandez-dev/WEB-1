import Link from "next/link";
import { IconoFlecha, IconoMotor, IconoMovil, IconoTorno } from "@/components/Iconos";
import { clasesBoton } from "@/lib/estilos";

const pasos = [
  { Icono: IconoTorno, titulo: "El torno avisa", texto: "Cada vez que alguien entra o sale, el torno manda un POST a la API de AforoYa." },
  { Icono: IconoMotor, titulo: "El servidor cuenta", texto: "La API suma y resta, y no deja pasar de las plazas del gimnasio ni bajar de cero." },
  { Icono: IconoMovil, titulo: "Tú miras el semáforo", texto: "La ficha del gimnasio se actualiza sola: verde, ámbar o rojo, antes de salir de casa." },
];

// Portada: Server Component sin datos, así que Next.js la prerenderiza en el build (estática).
export default function Inicio() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-margen pt-12 pb-seccion motion-safe:animate-entrada md:px-8 md:pt-20">
        <h1 className="titular max-w-4xl text-5xl xs:text-6xl md:text-7xl">
          Mira el aforo <span className="text-verde-oscuro dark:text-verde">antes de salir de casa.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-tinta-suave md:text-xl dark:text-niebla-suave">
          AforoYa lee los tornos de los gimnasios de tu barrio y te enseña cuánta gente hay dentro, ahora, con un
          semáforo. Elige la hora tranquila y entrena sin esperar por las máquinas.
        </p>
        <div className="mt-8 flex flex-col gap-3 xs:flex-row">
          <Link href="/gimnasios" className={clasesBoton("primario")}>
            Ver los gimnasios
            <IconoFlecha className="size-4" />
          </Link>
          <Link href="/demo" className={clasesBoton("secundario")}>
            Tengo un gimnasio
          </Link>
        </div>
      </section>

      <section aria-labelledby="como-funciona" className="bg-papel-hondo py-seccion dark:bg-noche-alta">
        <div className="mx-auto max-w-6xl px-margen md:px-8">
          <h2 id="como-funciona" className="titular text-4xl md:text-5xl">
            Cómo funciona
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {pasos.map(({ Icono, titulo, texto }, i) => (
              <li key={titulo} className="flex flex-col gap-3">
                <span className="flex items-center gap-3 text-verde-oscuro dark:text-verde">
                  <Icono className="size-8" />
                  <span className="text-sm font-bold tabular-nums">0{i + 1}</span>
                </span>
                <h3 className="text-xl font-bold">{titulo}</h3>
                <p className="text-tinta-suave dark:text-niebla-suave">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
