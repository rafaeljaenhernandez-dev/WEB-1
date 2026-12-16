import Card from "./aurora/Card.jsx";
import { cn } from "./aurora/cn.js";
import { BARRAS } from "../datos/panel.js";

export default function GraficoBarras() {
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="font-display text-lg font-semibold">Ingresos por mes</h2>
      <div className="flex h-52 items-end gap-2 border-b border-slate-200 dark:border-borde-noche">
        {BARRAS.map((barra) => (
          <div key={barra.mes} className="group flex flex-1 flex-col items-center gap-1">
            <span className="text-xs text-slate-500 tabular-nums opacity-0 transition group-hover:opacity-100">
              {barra.valor}
            </span>
            <div
              className={cn(
                "w-full rounded-t-md bg-aurora-300 transition duration-200 group-hover:bg-aurora-600 dark:bg-aurora-700 dark:group-hover:bg-aurora-400",
                barra.altura,
              )}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        {BARRAS.map((barra) => (
          <span key={barra.mes} className="flex-1 text-center text-xs text-slate-500">
            {barra.mes}
          </span>
        ))}
      </div>
    </Card>
  );
}
