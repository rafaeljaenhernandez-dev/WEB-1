// Toda la tarjeta es un enlace con group: las reacciones dependen de group-hover
export default function TarjetaProyecto({ proyecto }) {
  return (
    <a
      href={proyecto.url}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-hidden dark:bg-slate-900 dark:ring-slate-800"
    >
      {/* overflow-hidden: el zoom no se sale de las esquinas */}
      <div className="relative overflow-hidden">
        <img
          src={proyecto.imagen}
          alt=""
          loading="lazy"
          className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {/* Reto: degradado que solo aparece en hover */}
        <div className="absolute inset-0 bg-linear-to-t from-indigo-950/70 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="flex items-center justify-between text-lg font-semibold transition duration-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
          {proyecto.titulo}
          <span aria-hidden="true" className="transition duration-300 group-hover:translate-x-1">
            →
          </span>
        </h3>
        <p className="flex-1 text-sm text-slate-600 dark:text-slate-400">{proyecto.descripcion}</p>
        <div className="flex flex-wrap gap-2">
          {proyecto.etiquetas.map((etiqueta) => (
            <span
              key={etiqueta}
              className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
            >
              {etiqueta}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
