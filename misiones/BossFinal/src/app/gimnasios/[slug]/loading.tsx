// Mientras leerGimnasio responde, Next.js enseña esto en lugar de la ficha
// (es un <Suspense> automático alrededor de page.tsx). La barra lateral
// del layout de /gimnasios no desaparece: solo cambia el hueco de la ficha.
export default function CargandoFicha() {
  return (
    <div role="status" aria-label="Cargando el gimnasio" className="animate-pulse">
      <div className="h-4 w-40 rounded bg-linea dark:bg-linea-noche" />
      <div className="mt-3 h-12 w-3/4 rounded-lg bg-linea dark:bg-linea-noche" />
      <div className="mt-4 h-4 w-2/3 rounded bg-linea dark:bg-linea-noche" />
      <div className="mt-8 h-56 rounded-pastilla bg-linea dark:bg-linea-noche" />
      <span className="sr-only">Cargando el aforo…</span>
    </div>
  );
}
