import { cn } from "./cn.js";

export default function Card({ as: Etiqueta = "article", className, children }) {
  return (
    <Etiqueta
      className={cn(
        "rounded-card bg-white p-6 shadow-md ring-1 ring-slate-200 dark:bg-slate-900 dark:shadow-none dark:ring-slate-800",
        className,
      )}
    >
      {children}
    </Etiqueta>
  );
}
