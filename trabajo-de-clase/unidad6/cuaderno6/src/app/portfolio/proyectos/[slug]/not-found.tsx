import Link from "next/link";

export default function ProyectoNoEncontrado() {
  return (
    <section className="space-y-3 py-10 text-center">
      <p className="text-5xl">🛸</p>
      <h1 className="text-2xl font-bold">Ese proyecto no está en mi órbita</h1>
      <Link href="/portfolio/proyectos" className="text-acento underline">
        Volver a los proyectos
      </Link>
    </section>
  );
}
