import type { EstadoAforo } from "@/lib/almacen";
import { luces, type Luz } from "@/lib/aforo";
import { cn } from "@/lib/cn";
import { clasesLuz } from "@/lib/estilos";
import { textoEstado } from "./Luz";

const orden: Luz[] = ["rojo", "ambar", "verde"];

// El semáforo grande de la ficha (el widget de la M5). Sin hooks ni eventos:
// lo pinta el servidor y también el panel en vivo cuando llegan datos nuevos.
export default function SemaforoGrande({ estado }: { estado: EstadoAforo }) {
  const consejo = estado.luz ? `${luces[estado.luz].nombre}. ${luces[estado.luz].consejo}` : "Cerrado ahora.";

  return (
    <div className="flex items-center gap-6">
      <div aria-hidden="true" className="flex flex-col gap-2 rounded-full bg-black/40 p-2">
        {orden.map((luz) => (
          <span
            key={luz}
            className={cn(
              "size-7 rounded-full transition-opacity duration-300",
              clasesLuz[luz].lampara,
              luz === estado.luz ? "opacity-100" : "opacity-15",
            )}
          />
        ))}
      </div>
      <div>
        <p className="titular text-7xl tabular-nums sm:text-8xl">{textoEstado(estado)}</p>
        <p className={cn("mt-2 text-xl font-bold", clasesLuz[estado.luz ?? "apagado"].brillo)}>
          {consejo}
        </p>
      </div>
    </div>
  );
}
