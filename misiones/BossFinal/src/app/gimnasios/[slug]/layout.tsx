import { notFound } from "next/navigation";
import { existeGimnasio } from "@/lib/gimnasios";

// ¿Existe el gimnasio? Se comprueba aquí, en el layout de [slug], y no solo en
// la página: page.tsx va dentro del <Suspense> de loading.tsx, y cuando llama a
// notFound() el streaming ya ha empezado y la respuesta sale con un 200.
// El layout se renderiza antes de ese Suspense, así que aquí el 404 es un 404
// de verdad. Mira el catálogo, que es instantáneo. La página de 404 la pinta
// gimnasios/not-found.tsx (uno de su misma carpeta no vería este layout).
export default async function LayoutFicha({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!existeGimnasio(slug)) notFound();
  return children;
}
