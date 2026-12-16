export const metadata = { title: "Bitácora" };

const ENTRADAS = ["Día 1: la base responde en /.", "Día 2: abiertas /mision y /bitacora.", "Día 3: la barra vive en el layout."];

export default function BitacoraPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">📓 Bitácora</h1>
      <ol className="mt-4 list-decimal space-y-1 pl-6 text-slate-600">
        {ENTRADAS.map((entrada) => (
          <li key={entrada}>{entrada}</li>
        ))}
      </ol>
    </main>
  );
}
