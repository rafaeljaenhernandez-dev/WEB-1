import Link from "next/link";
import { PROYECTOS } from "@/lib/proyectos";

export default function PortfolioInicio() {
  return (
    <section className="space-y-4">
      <h1 className="text-4xl font-extrabold">Hola, soy estudiante de Ingeniería del Software</h1>
      <p className="max-w-2xl text-lg text-slate-600">
        Construyo webs desde el DOM a mano hasta Next.js. Aquí tienes {PROYECTOS.length} proyectos del curso.
      </p>
      <Link href="/portfolio/proyectos" className="inline-block rounded-lg bg-acento px-5 py-2.5 font-semibold text-white hover:bg-orange-600">
        Ver proyectos →
      </Link>
    </section>
  );
}
