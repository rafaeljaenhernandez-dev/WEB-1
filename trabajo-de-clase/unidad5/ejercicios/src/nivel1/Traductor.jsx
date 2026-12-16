// 1.2 Traductor humano de Tailwind: el CSS aproximado de cada línea
// (comprobado después con IntelliSense y la pestaña Styles de DevTools)

const LINEAS = [
  {
    clases: "mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg",
    css: `margin-inline: auto;
max-width: 28rem;            /* 448px */
border-radius: 1rem;
background-color: #fff;
padding: 1.5rem;             /* 24px */
box-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);`,
  },
  {
    clases: "text-sm font-medium uppercase tracking-wide text-gray-500",
    css: `font-size: .875rem; line-height: 1.25rem;
font-weight: 500;
text-transform: uppercase;
letter-spacing: .025em;
color: var(--color-gray-500); /* gris medio */`,
  },
  {
    clases: "flex flex-col gap-2 md:flex-row md:items-center",
    css: `display: flex;
flex-direction: column;
gap: .5rem;
@media (width >= 48rem) {     /* 768px */
  flex-direction: row;
  align-items: center;
}`,
  },
  {
    clases: "size-16 rounded-full object-cover ring-2 ring-emerald-400",
    css: `width: 4rem; height: 4rem;
border-radius: calc(infinity * 1px);  /* círculo */
object-fit: cover;
box-shadow: 0 0 0 2px var(--color-emerald-400);  /* el ring es una sombra, no un borde */`,
  },
  {
    clases: "text-blue-600/75 underline hover:text-blue-800",
    css: `color: color-mix(in oklab, var(--color-blue-600) 75%, transparent);
text-decoration-line: underline;
&:hover { color: var(--color-blue-800); }  /* en la v4, solo en dispositivos con hover */`,
  },
];

export default function Traductor() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">1.2 Traductor humano de Tailwind</h1>
      {LINEAS.map((linea) => (
        <section key={linea.clases} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <code className="text-sm text-violet-700 dark:text-violet-300">{linea.clases}</code>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-3 text-sm text-slate-100">{linea.css}</pre>
        </section>
      ))}
      <section className="rounded-xl border-l-4 border-violet-500 bg-violet-50 p-4 dark:bg-violet-950/40">
        <h2 className="font-semibold">Reto de nota: ¿por qué md:flex-row no anula el gap-2 pero sí el flex-col?</h2>
        <p className="mt-2 text-slate-700 dark:text-slate-300">
          Porque cada utilidad toca una sola propiedad CSS. <code>flex-col</code> y <code>md:flex-row</code> escriben las dos
          en <code>flex-direction</code>, y la de <code>md:</code> va dentro de un <code>@media</code> que Tailwind coloca
          después en la hoja, así que desde 768 px gana. <code>gap-2</code> escribe <code>gap</code>, una propiedad que
          ninguna clase de <code>md:</code> toca, así que sigue aplicándose en todos los anchos.
        </p>
      </section>
    </main>
  );
}
