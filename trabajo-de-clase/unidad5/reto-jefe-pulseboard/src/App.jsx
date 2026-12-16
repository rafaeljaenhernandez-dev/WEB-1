import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import TarjetaMetrica from "./components/TarjetaMetrica.jsx";
import GraficoBarras from "./components/GraficoBarras.jsx";
import TablaTransacciones from "./components/TablaTransacciones.jsx";
import { ENLACES, METRICAS } from "./datos/panel.js";
import { useTema } from "./hooks/useTema.js";

export default function App() {
  const { oscuro, alternar } = useTema();
  const [activo, setActivo] = useState("resumen");
  const titulo = ENLACES.find((enlace) => enlace.id === activo).texto;

  return (
    <div className="min-h-screen bg-fondo text-slate-900 dark:bg-noche dark:text-slate-100">
      <Sidebar activo={activo} onElegir={setActivo} />
      <div className="lg:pl-sidebar">
        <Topbar titulo={titulo} oscuro={oscuro} onTema={alternar} />
        <main className="flex flex-col gap-6 p-4 sm:p-8">
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {METRICAS.map((metrica) => (
              <TarjetaMetrica key={metrica.id} {...metrica} />
            ))}
          </section>
          <GraficoBarras />
          <TablaTransacciones />
        </main>
      </div>
    </div>
  );
}
