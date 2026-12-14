"use client"; // error.tsx siempre es un Client Component: necesita onClick para reintentar.

import Link from "next/link";
import { clasesBoton } from "@/lib/estilos";

// Salta cuando la ficha lanza un error al renderizar en el servidor, por
// ejemplo con Gym Tetuán, cuyos tornos no responden. En producción Next.js
// no manda al navegador el mensaje del error del servidor (podría tener datos
// sensibles), solo un digest; por eso el texto de aquí es general.
// En Next.js 16.5 la prop para reintentar es retry (el PDF de la U6 usa reset,
// que sigue existiendo pero no vuelve a pedir los datos al servidor).
export default function ErrorFicha({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div role="alert" className="rounded-pastilla bg-papel-hondo p-8 dark:bg-noche-alta">
      <p className="text-sm font-bold tracking-widest text-rojo-oscuro uppercase dark:text-rojo">Sin datos</p>
      <h1 className="titular mt-2 text-4xl">No podemos leer el aforo de este gimnasio</h1>
      <p className="mt-3 max-w-xl text-tinta-suave dark:text-niebla-suave">
        Sus tornos no nos están mandando datos. Puede ser un corte de conexión del gimnasio: prueba otra vez en un rato o
        mira otro gimnasio del barrio.
      </p>
      {error.digest && (
        <p className="mt-2 text-xs text-tinta-suave dark:text-niebla-suave">Código del error: {error.digest}</p>
      )}
      <div className="mt-6 flex flex-col gap-3 xs:flex-row">
        <button type="button" onClick={() => retry()} className={clasesBoton("primario")}>
          Reintentar
        </button>
        <Link href="/gimnasios" className={clasesBoton("secundario")}>
          Ver otros gimnasios
        </Link>
      </div>
    </div>
  );
}
