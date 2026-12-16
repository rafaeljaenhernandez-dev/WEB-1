import { useId } from "react";
import { cn } from "./cn.js";

export default function Input({ etiqueta, error, ayuda, className, ...resto }) {
  const id = useId();
  const idMensaje = `${id}-mensaje`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {etiqueta}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error || ayuda ? idMensaje : undefined}
        className={cn(
          "rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 transition",
          "focus-visible:border-aurora-500 focus-visible:ring-2 focus-visible:ring-aurora-200 focus-visible:outline-hidden",
          "disabled:cursor-not-allowed disabled:bg-slate-100 disabled:opacity-60",
          "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus-visible:ring-aurora-700",
          error && "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200 dark:border-red-500",
          className,
        )}
        {...resto}
      />
      {(error || ayuda) && (
        <p id={idMensaje} className={cn("text-sm", error ? "text-red-600 dark:text-red-400" : "text-slate-500")}>
          {error ?? ayuda}
        </p>
      )}
    </div>
  );
}
