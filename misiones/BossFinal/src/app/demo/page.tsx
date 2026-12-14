import type { Metadata } from "next";
import FormularioDemo from "@/components/FormularioDemo";
import { contarSolicitudes } from "@/lib/solicitudes";

export const metadata: Metadata = {
  title: "Pide una demo",
  description: "Pon AforoYa en tu gimnasio: te enseñamos cómo funciona con tus tornos.",
};

// Server Component. No usa nada dinámico, así que Next.js la genera en el build
// (estática). Cuando alguien pide una demo, la Server Action llama a
// revalidatePath("/demo") y la página se regenera con la cuenta nueva.
export default async function PaginaDemo() {
  const total = await contarSolicitudes();

  return (
    <main className="mx-auto max-w-3xl px-margen py-12 md:px-8 md:py-16">
      <h1 className="titular text-5xl md:text-6xl">Pon AforoYa en tu gimnasio</h1>
      <p className="mt-4 text-lg text-tinta-suave dark:text-niebla-suave">
        Conectamos tus tornos en una mañana y tus socios ven el semáforo desde el móvil. Déjanos tus datos y te
        enseñamos una demo con tu gimnasio.
      </p>
      <p className="mt-2 text-sm font-semibold">
        {total === 0 ? "Sé el primer gimnasio en pedirla." : `Ya la han pedido ${total} ${total === 1 ? "gimnasio" : "gimnasios"}.`}
      </p>

      <div className="mt-10 rounded-pastilla bg-white/60 p-6 ring-1 ring-linea sm:p-8 dark:bg-noche-alta dark:ring-linea-noche">
        <FormularioDemo />
      </div>
    </main>
  );
}
