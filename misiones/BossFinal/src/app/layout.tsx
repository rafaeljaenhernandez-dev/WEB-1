import type { Metadata } from "next";
import Script from "next/script";
import Cabecera from "@/components/Cabecera";
import Pie from "@/components/Pie";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AforoYa · El aforo de tu gimnasio en directo",
    template: "%s · AforoYa",
  },
  description:
    "AforoYa lee los tornos de los gimnasios y enseña el aforo en directo con un semáforo, para que elijas la hora tranquila.",
};

// Pone .dark en <html> antes de que se pinte nada: así no se ve un instante
// la página en claro (era el fallo del modo oscuro en la M5). Lee lo que se
// eligió la última vez y, si no hay nada, la preferencia del sistema.
const scriptTema = `
try {
  var guardado = localStorage.getItem("aforoya-tema");
  var oscuro = guardado ? guardado === "oscuro" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", oscuro);
} catch (e) {}
`;

// Layout raíz: Server Component. Solo BotonTema, dentro de la cabecera, es cliente.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: el script cambia la clase de <html> antes de hidratar.
    <html lang="es" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <Script id="tema" strategy="beforeInteractive">
          {scriptTema}
        </Script>
        <Cabecera />
        <div className="flex-1">{children}</div>
        <Pie />
      </body>
    </html>
  );
}
