// En el grupo (escaparate) para que solo afecte al escaparate y no a la ficha
export default function CargandoEscaparate() {
  return (
    <div className="grid animate-pulse grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="h-64 rounded-xl bg-slate-200" />
      ))}
    </div>
  );
}
