import FormularioVisita from "@/components/FormularioVisita";
import { getVisitas } from "@/lib/visitas";

export const metadata = { title: "Libro de visitas" };

// Los datos cambian con cada firma (también las que llegan por curl): sin caché
export const dynamic = "force-dynamic";

const formatoFecha = new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeStyle: "short" });

// Server Component: lee el almacén directamente. Solo el formulario es cliente.
export default async function VisitasPage() {
  const visitas = await getVisitas();
  return (
    <main className="mx-auto max-w-2xl space-y-6 px-6 py-10">
      <h1 className="text-3xl font-bold">📖 Libro de visitas</h1>
      <FormularioVisita />
      <h2 className="text-xl font-semibold">
        {visitas.length} {visitas.length === 1 ? "firma" : "firmas"}
      </h2>
      <ul className="space-y-3">
        {visitas.map((visita) => (
          <li key={visita.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <p>{visita.mensaje}</p>
            <p className="mt-2 text-sm text-slate-500">
              — {visita.autor}, {formatoFecha.format(new Date(visita.fecha))}
            </p>
          </li>
        ))}
      </ul>
      <aside className="rounded-xl border-l-4 border-acento bg-orange-50 p-4 text-sm text-slate-700">
        <strong>¿Server Action o Route Handler?</strong> La Server Action es para formularios de mi propia app: se llama
        como una función, valida en el servidor y con revalidatePath refresca la página sin escribir ningún fetch. El
        Route Handler (/api/visitas) es una API HTTP normal: lo uso cuando lo llama alguien de fuera, como curl, otra app
        o un móvil.
      </aside>
    </main>
  );
}
