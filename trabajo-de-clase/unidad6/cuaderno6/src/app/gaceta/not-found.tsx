import Link from "next/link";

export default function ArticuloNoEncontrado() {
  return (
    <section className="space-y-4 py-16 text-center">
      <p className="text-6xl">📰</p>
      <h1 className="text-3xl font-black">Esta noticia no ha salido en ninguna edición</h1>
      <p className="text-stone-600">Puede que la enlazaran mal o que la redacción la retirara.</p>
      <Link href="/gaceta" className="inline-block border-2 border-stone-900 px-4 py-2 font-bold hover:bg-stone-900 hover:text-stone-50">
        Volver a la portada
      </Link>
    </section>
  );
}
