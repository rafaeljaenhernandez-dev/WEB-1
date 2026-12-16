import { cn } from "./cn.js";

const COLORES = {
  aurora: "bg-aurora-100 text-aurora-700 dark:bg-aurora-700/30 dark:text-aurora-200",
  gris: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  verde: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  ambar: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  rojo: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300",
};

export default function Badge({ color = "aurora", className, children }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", COLORES[color], className)}>
      {children}
    </span>
  );
}
