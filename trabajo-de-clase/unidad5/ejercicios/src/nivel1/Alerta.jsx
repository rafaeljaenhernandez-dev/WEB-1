// 1.4 Alerta con tres humores
// Las clases van completas en el objeto: Tailwind solo genera lo que ve escrito
// tal cual en el código, así que bg-${color}-50 no funcionaría.
const ESTILOS = {
  exito: { caja: "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10", titulo: "text-emerald-800 dark:text-emerald-300", icono: "✅" },
  aviso: { caja: "border-amber-500 bg-amber-50 dark:bg-amber-500/10", titulo: "text-amber-800 dark:text-amber-300", icono: "⚠️" },
  error: { caja: "border-red-500 bg-red-50 dark:bg-red-500/10", titulo: "text-red-800 dark:text-red-300", icono: "⛔" },
};

export function Alerta({ tipo = "aviso", titulo, children }) {
  const estilo = ESTILOS[tipo];
  return (
    <div role={tipo === "error" ? "alert" : "status"} className={`rounded-r-lg border-l-4 p-4 ${estilo.caja}`}>
      <p className={`font-semibold ${estilo.titulo}`}>
        <span aria-hidden="true">{estilo.icono}</span> {titulo}
      </p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{children}</p>
    </div>
  );
}

export default function DemoAlertas() {
  return (
    <main className="mx-auto max-w-xl space-y-4 p-8">
      <h1 className="text-2xl font-bold">1.4 Alerta con tres humores</h1>
      <Alerta tipo="exito" titulo="¡Guardado!">
        Tus cambios se han guardado correctamente.
      </Alerta>
      <Alerta tipo="aviso" titulo="Queda poco espacio">
        Has usado el 90 % de tu almacenamiento.
      </Alerta>
      <Alerta tipo="error" titulo="No se pudo enviar">
        Revisa tu conexión e inténtalo de nuevo.
      </Alerta>
    </main>
  );
}
