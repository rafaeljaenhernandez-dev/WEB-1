import Marca from "./Marca.jsx";

export default function Pie() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-6 px-margen py-12 text-sm text-tinta-suave md:flex-row md:items-start md:justify-between md:px-8 dark:text-niebla-suave">
      <div className="text-tinta dark:text-niebla">
        <Marca />
      </div>
      <div className="max-w-md space-y-2 md:text-right">
        <p>Rafael Jaén, Iván, Pablo Manzanedo, Jaime, Jorge Mergelina y David · Proyectos III, U-tad, 2026.</p>
        <p>Proyecto académico. Los aforos de esta página son simulados.</p>
        <p>
          <a
            href="https://rafaeljaenhernandez-dev.github.io/PROYECTOS3/clase-gimnasio/pantalla.html"
            className="font-semibold text-verde-oscuro underline underline-offset-4 hover:no-underline dark:text-verde"
          >
            Abre la demo en directo
          </a>
        </p>
      </div>
    </footer>
  );
}
