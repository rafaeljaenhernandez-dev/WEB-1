// Esqueleto que se ve ~2 s mientras /archivo resuelve. El resto de rutas no se bloquea.
export default function CargandoArchivo() {
  return (
    <main className="mx-auto max-w-3xl animate-pulse px-6 py-12" aria-label="Cargando el archivo">
      <div className="h-9 w-48 rounded bg-gray-200" />
      <div className="mt-6 space-y-3">
        <div className="h-14 rounded bg-gray-200" />
        <div className="h-14 rounded bg-gray-200" />
        <div className="h-14 rounded bg-gray-200" />
      </div>
    </main>
  );
}
