import Card from "./aurora/Card.jsx";
import { cn } from "./aurora/cn.js";

const formato = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Signo + flecha + color: la información no depende solo del color
export default function TarjetaMetrica({ etiqueta, valor, variacion }) {
  const sube = variacion >= 0;
  return (
    <Card className="flex flex-col gap-2 p-5">
      <p className="text-sm text-slate-500 dark:text-slate-400">{etiqueta}</p>
      <p className="font-display text-3xl font-bold tabular-nums">{valor}</p>
      <p
        className={cn(
          "text-sm font-medium tabular-nums",
          sube ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400",
        )}
      >
        {sube ? "▲ +" : "▼ "}
        {formato.format(variacion)} % <span className="font-normal text-slate-500">vs. mes anterior</span>
      </p>
    </Card>
  );
}
