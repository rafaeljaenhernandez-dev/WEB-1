export const metadata = { title: "Colores" };

const MUESTRAS = ["bg-red-500", "bg-amber-400", "bg-emerald-500", "bg-sky-500", "bg-violet-500", "bg-acento"];

export default function ColoresPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">🎨 Experimento: colores</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        {MUESTRAS.map((clase) => (
          <div key={clase} className={`size-16 rounded-xl shadow ${clase}`} title={clase} />
        ))}
      </div>
    </>
  );
}
