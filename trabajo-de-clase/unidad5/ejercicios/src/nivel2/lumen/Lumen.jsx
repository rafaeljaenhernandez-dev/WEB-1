import { useTema } from "./useTema.js";

const FEATURES = [
  { icono: "⏱️", titulo: "Sesiones Pomodoro", texto: "Bloques de 25 minutos con descansos automáticos para que estudiar no se haga eterno." },
  { icono: "📈", titulo: "Rachas y progreso", texto: "Cada día que cumples tu objetivo suma a la racha. Verás tu semana de un vistazo." },
  { icono: "🧠", titulo: "Repaso espaciado", texto: "Lumen te recuerda los temas justo antes de que se te olviden, no la noche antes del examen." },
];

const PLANES = [
  { nombre: "Gratis", precio: "0 €", detalle: "para empezar", ventajas: ["3 asignaturas", "Pomodoro básico", "Racha semanal"] },
  {
    nombre: "Pro",
    precio: "3,99 €",
    detalle: "al mes",
    ventajas: ["Asignaturas ilimitadas", "Repaso espaciado", "Estadísticas completas", "Sincroniza en todos tus dispositivos"],
    destacado: true,
  },
  { nombre: "Equipo", precio: "9,99 €", detalle: "al mes, hasta 6", ventajas: ["Todo lo de Pro", "Salas de estudio", "Retos de grupo"] },
];

function BotonTema() {
  const { tema, alternar } = useTema();
  return (
    <button
      onClick={alternar}
      aria-label={tema === "oscuro" ? "Pasar a tema claro" : "Pasar a tema oscuro"}
      className="fixed top-16 right-4 z-30 cursor-pointer rounded-full border border-amber-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-md transition hover:shadow-lg focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-hidden dark:border-amber-500/40 dark:bg-slate-800 dark:text-amber-200"
    >
      {tema === "oscuro" ? "☀️ Claro" : "🌙 Oscuro"}
    </button>
  );
}

export default function Lumen() {
  return (
    <div className="bg-amber-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <BotonTema />

      {/* Hero: Flexbox centrado, botones apilados en móvil y en fila desde sm: */}
      <section className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
        <p className="rounded-full bg-amber-200 px-4 py-1 text-sm font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">
          💡 Nuevo: modo examen
        </p>
        <h1 className="max-w-3xl bg-linear-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
          Estudia con luz propia
        </h1>
        <p className="max-w-xl text-lg text-slate-600 dark:text-slate-400">
          Lumen convierte tus horas de estudio en hábitos: sesiones cortas, rachas y repasos en el momento justo.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#precios"
            className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-slate-950 shadow-md transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:outline-hidden"
          >
            Empieza gratis
          </a>
          <a
            href="#features"
            className="rounded-xl border border-slate-300 px-6 py-3 font-semibold transition hover:bg-white focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:outline-hidden dark:border-slate-700 dark:hover:bg-slate-900"
          >
            Ver cómo funciona
          </a>
        </div>
      </section>

      {/* Features: 1 columna en móvil, 3 desde lg:, misma altura */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-center text-3xl font-bold md:text-4xl">Todo lo que necesitas para no dejarlo para mañana</h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.titulo}
              className="flex h-full flex-col gap-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-amber-100 dark:bg-slate-900 dark:ring-slate-800"
            >
              <span className="text-4xl">{feature.icono}</span>
              <h3 className="text-xl font-semibold">{feature.titulo}</h3>
              <p className="text-slate-600 dark:text-slate-400">{feature.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Precios: el Pro destaca con escala, borde y etiqueta, sin romper la rejilla */}
      <section id="precios" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Planes</h2>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
          {PLANES.map((plan) => (
            <article
              key={plan.nombre}
              className={
                plan.destacado
                  ? "relative flex flex-col gap-4 rounded-2xl border-2 border-amber-500 bg-white p-8 shadow-xl lg:scale-105 dark:bg-slate-900"
                  : "flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900"
              }
            >
              {plan.destacado && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950 uppercase">
                  Recomendado
                </span>
              )}
              <h3 className="text-xl font-semibold">{plan.nombre}</h3>
              <p>
                <span className="text-4xl font-extrabold">{plan.precio}</span>{" "}
                <span className="text-slate-500 dark:text-slate-400">{plan.detalle}</span>
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                {plan.ventajas.map((ventaja) => (
                  <li key={ventaja}>✓ {ventaja}</li>
                ))}
              </ul>
              <button
                className={
                  plan.destacado
                    ? "mt-2 cursor-pointer rounded-xl bg-amber-500 py-3 font-semibold text-slate-950 hover:bg-amber-400"
                    : "mt-2 cursor-pointer rounded-xl border border-slate-300 py-3 font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                }
              >
                Elegir {plan.nombre}
              </button>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-amber-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-500">
        Lumen · hecho en la U-tad
      </footer>
    </div>
  );
}
