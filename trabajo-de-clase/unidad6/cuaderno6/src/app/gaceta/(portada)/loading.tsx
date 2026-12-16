// En el grupo (portada): solo afecta a la portada; el detalle no lo hereda
export default function CargandoPortada() {
  return (
    <div className="animate-pulse space-y-10">
      <div className="space-y-3 border-b border-stone-300 pb-8">
        <div className="h-3 w-24 rounded bg-stone-300" />
        <div className="h-12 w-3/4 rounded bg-stone-300" />
        <div className="h-5 w-2/3 rounded bg-stone-200" />
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-32 rounded bg-stone-200" />
        ))}
      </div>
    </div>
  );
}
