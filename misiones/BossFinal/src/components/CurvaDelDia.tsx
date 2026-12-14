import { formatoHora, HORA_APERTURA, luzDe } from "@/lib/aforo";
import { cn } from "@/lib/cn";
import { clasesLuz } from "@/lib/estilos";

// La curva típica del día con Grid (una columna por hora, como en la M5).
// La altura de cada barra es un dato, no un estilo de diseño: va en style.
export default function CurvaDelDia({ curva, horaActual }: { curva: number[]; horaActual: number }) {
  return (
    <figure>
      <div className="grid h-40 grid-cols-17 items-end gap-1" role="img" aria-label="Aforo típico de cada hora del día">
        {curva.map((aforo, i) => {
          const hora = HORA_APERTURA + i;
          const ahora = hora === horaActual;
          return (
            <div key={hora} className="flex h-full flex-col justify-end">
              <div
                className={cn(
                  "rounded-t-md",
                  clasesLuz[luzDe(aforo)].lampara,
                  ahora ? "ring-2 ring-tinta ring-offset-2 ring-offset-papel dark:ring-niebla dark:ring-offset-noche" : "opacity-60",
                )}
                style={{ height: `${Math.max(aforo, 3)}%` }}
                title={`${formatoHora(hora)}: ${aforo} %`}
              />
            </div>
          );
        })}
      </div>
      <div aria-hidden="true" className="mt-2 grid grid-cols-17 gap-1 text-center text-[0.65rem] text-tinta-suave tabular-nums dark:text-niebla-suave">
        {curva.map((_, i) => (
          // En móvil solo las horas impares, para que no se pisen.
          <span key={i} className={i % 2 === 1 ? "invisible sm:visible" : undefined}>
            {HORA_APERTURA + i}
          </span>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-tinta-suave dark:text-niebla-suave">
        Aforo típico de un día entre semana. La barra marcada es la hora de ahora.
      </figcaption>
    </figure>
  );
}
