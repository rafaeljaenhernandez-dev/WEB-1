"use client";
// La única hoja cliente del portfolio: usePathname es un hook del navegador.
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function EnlaceActivo({ href, children }: { href: string; children: React.ReactNode }) {
  const activo = usePathname() === href;
  return (
    <Link href={href} className={activo ? "font-bold text-acento underline" : "text-slate-600 hover:text-slate-900"}>
      {children}
    </Link>
  );
}
