export const metadata = { title: "Archivo" };

// 1.4 La sala de espera: este Server Component simula una consulta lenta.
// Mientras tanto Next muestra loading.tsx (un Suspense automático de la ruta).
// Leer los expedientes en el momento hace la ruta dinámica (si no, se haría en el build).
export const dynamic = "force-dynamic";

const EXPEDIENTES = ["Expediente 001: señal desconocida", "Expediente 002: el módulo perdido", "Expediente 003: la tormenta solar"];

export default async function ArchivoPage() {
  await new Promise((r) => setTimeout(r, 2000));
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">🗄️ Archivo</h1>
      <ul className="mt-6 space-y-3">
        {EXPEDIENTES.map((expediente) => (
          <li key={expediente} className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200">
            {expediente}
          </li>
        ))}
      </ul>
    </main>
  );
}
