import Link from "next/link";
import { clasesBoton } from "@/lib/estilos";

// 404 de toda la app: cualquier URL que no existe.
export default function NoEncontrado() {
  return (
    <main className="mx-auto max-w-6xl px-margen py-seccion md:px-8">
      <p className="text-sm font-bold tracking-widest text-tinta-suave uppercase dark:text-niebla-suave">Error 404</p>
      <h1 className="titular mt-2 text-5xl md:text-6xl">Esta página está en rojo… de lo vacía que está.</h1>
      <p className="mt-4 max-w-xl text-lg text-tinta-suave dark:text-niebla-suave">No existe. Vuelve a la portada o mira el aforo del barrio.</p>
      <div className="mt-8 flex flex-col gap-3 xs:flex-row">
        <Link href="/" className={clasesBoton("primario")}>
          Ir a la portada
        </Link>
        <Link href="/gimnasios" className={clasesBoton("secundario")}>
          Ver los gimnasios
        </Link>
      </div>
    </main>
  );
}
