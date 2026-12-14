"use client";

// Client Component: usePathname (de next/navigation) solo existe en el cliente.
// Lo necesito para marcar el gimnasio que estás viendo, porque el layout de
// /gimnasios no se vuelve a renderizar al navegar entre fichas hermanas.
// Recibe datos ya hechos (texto) y el punto de luz como children desde el servidor.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { foco } from "@/lib/estilos";

type Props = { href: string; children: React.ReactNode };

export default function EnlaceLateral({ href, children }: Props) {
  const ruta = usePathname();
  const activo = ruta === href;

  return (
    <Link
      href={href}
      aria-current={activo ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm whitespace-nowrap transition-colors",
        "hover:bg-tinta/5 dark:hover:bg-niebla/10",
        activo && "bg-tinta text-papel hover:bg-tinta dark:bg-niebla dark:text-noche dark:hover:bg-niebla",
        foco,
      )}
    >
      {children}
    </Link>
  );
}
