import Link from "next/link";

// Índice del cuaderno: un enlace a cada ejercicio
const EJERCICIOS = [
  { href: "/mision", texto: "1.1 Rutas: /mision y /bitacora" },
  { href: "/labs/colores", texto: "1.2 Layout anidado: /labs" },
  { href: "/invitado/ada", texto: "1.3 Ruta dinámica: /invitado/[nombre]" },
  { href: "/archivo", texto: "1.4 loading.tsx: /archivo" },
  { href: "/portfolio", texto: "M1 · Operación Portfolio" },
  { href: "/bazar", texto: "M2 · El bazar galáctico" },
  { href: "/visitas", texto: "M3 · El libro de visitas" },
  { href: "/gaceta", texto: "Reto jefe · La Gaceta" },
];

export default function Inicio() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">Cuaderno 6 · Next.js</h1>
      <p className="mt-2 text-slate-600">Ejercicios de clase de la Unidad 6, cada uno en su ruta.</p>
      <ul className="mt-8 grid gap-2">
        {EJERCICIOS.map((ejercicio) => (
          <li key={ejercicio.href}>
            <Link href={ejercicio.href} className="block rounded-lg bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200 transition hover:ring-acento">
              {ejercicio.texto}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
