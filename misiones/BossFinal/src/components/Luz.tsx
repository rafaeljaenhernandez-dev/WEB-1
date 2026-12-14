import type { EstadoAforo } from "@/lib/almacen";
import { cn } from "@/lib/cn";
import { clasesLuz } from "@/lib/estilos";

// Piezas pequeñas para pintar un estado. No llevan 'use client' ni hooks:
// las usan Server Components y también el panel en vivo (cliente).

export function PuntoLuz({ estado, className }: { estado: EstadoAforo; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-3 shrink-0 rounded-full", clasesLuz[estado.luz ?? "apagado"].lampara, className)}
    />
  );
}

// "64 %", "Cerrado" o "Sin datos": el texto que acompaña siempre al color.
export function textoEstado(estado: EstadoAforo): string {
  if (estado.estado === "sin-datos") return "Sin datos";
  if (estado.estado === "cerrado") return "Cerrado";
  return `${estado.porcentaje} %`;
}
