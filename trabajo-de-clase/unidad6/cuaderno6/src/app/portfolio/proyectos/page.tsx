import TarjetaProyecto from "@/components/TarjetaProyecto";
import { PROYECTOS } from "@/lib/proyectos";

export const metadata = { title: "Proyectos" };

// Server Component: los datos se leen en el servidor y el HTML llega ya pintado
// (se ve en «View Source»). Nada de useEffect para cargarlos.
export default function ProyectosPage() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Proyectos</h1>
      <div className="grid gap-5 sm:grid-cols-2">
        {PROYECTOS.map((proyecto) => (
          <TarjetaProyecto key={proyecto.slug} proyecto={proyecto} />
        ))}
      </div>
    </section>
  );
}
