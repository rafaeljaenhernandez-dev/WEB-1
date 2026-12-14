import Marca from "./Marca";

export default function Pie() {
  return (
    <footer className="border-t border-linea dark:border-linea-noche">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-margen py-10 text-sm text-tinta-suave md:flex-row md:items-start md:justify-between md:px-8 dark:text-niebla-suave">
        <div className="text-tinta dark:text-niebla">
          <Marca />
        </div>
        <div className="max-w-md space-y-2 md:text-right">
          <p>AforoYa, proyecto de Proyectos III (U-tad, 2026). Boss Final de Web Development I.</p>
          <p>Proyecto académico: los gimnasios y los aforos son simulados. El tiempo es real (Open-Meteo).</p>
        </div>
      </div>
    </footer>
  );
}
