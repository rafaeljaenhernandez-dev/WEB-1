import Link from "next/link";
import { clasesBoton } from "@/lib/estilos";

// Lo pinta notFound() cuando el slug no es de ningún gimnasio (lo llama el
// layout de [slug], antes del streaming, para que salga un 404). Va dentro del
// layout de /gimnasios, así que la barra lateral sigue ahí para elegir otro.
export default function GimnasioNoEncontrado() {
  return (
    <div className="rounded-pastilla bg-papel-hondo p-8 dark:bg-noche-alta">
      <p className="text-sm font-bold tracking-widest text-tinta-suave uppercase dark:text-niebla-suave">Error 404</p>
      <h1 className="titular mt-2 text-4xl">Ese gimnasio no está en AforoYa</h1>
      <p className="mt-3 max-w-xl text-tinta-suave dark:text-niebla-suave">
        Puede que el enlace esté mal escrito o que el gimnasio todavía no tenga nuestros tornos. Elige uno del barrio.
      </p>
      <Link href="/gimnasios" className={clasesBoton("primario", "mt-6")}>
        Ver los gimnasios
      </Link>
    </div>
  );
}
