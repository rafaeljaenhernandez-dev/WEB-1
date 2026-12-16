import Link from "next/link";

export default function ProductoNoEncontrado() {
  return (
    <section className="space-y-3 py-16 text-center">
      <p className="text-5xl">🕳️</p>
      <h1 className="text-2xl font-bold">Ese producto se lo ha tragado un agujero negro</h1>
      <Link href="/bazar" className="text-acento underline">
        Volver al escaparate
      </Link>
    </section>
  );
}
