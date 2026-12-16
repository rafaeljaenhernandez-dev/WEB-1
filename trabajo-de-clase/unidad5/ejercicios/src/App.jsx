import { useState } from "react";
import BotonCaptura from "./nivel1/BotonCaptura.jsx";
import Traductor from "./nivel1/Traductor.jsx";
import Lumen from "./nivel2/lumen/Lumen.jsx";
import TarjetaRota from "./nivel1/TarjetaRota.jsx";
import DevFolio from "./nivel2/devfolio/DevFolio.jsx";
import DemoAlertas from "./nivel1/Alerta.jsx";
import Showcase from "./nivel2/aurora/Showcase.jsx";

// Ejercicios del menú, en el orden de las diapositivas
const ejercicios = [
  { id: "boton", titulo: "1.1 Botón de la captura", Componente: BotonCaptura },
  { id: "traductor", titulo: "1.2 Traductor", Componente: Traductor },
  { id: "lumen", titulo: "M1 · Lumen", Componente: Lumen },
  { id: "tarjeta", titulo: "1.3 Tarjeta en guerra", Componente: TarjetaRota },
  { id: "devfolio", titulo: "M2 · DevFolio", Componente: DevFolio },
  { id: "alerta", titulo: "1.4 Alerta", Componente: DemoAlertas },
  { id: "aurora", titulo: "M3 · Aurora UI", Componente: Showcase },
];

export default function App() {
  const [actual, setActual] = useState(ejercicios[0].id);
  const elegido = ejercicios.find((ejercicio) => ejercicio.id === actual);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <nav className="sticky top-0 z-40 flex flex-wrap gap-2 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <span className="mr-2 self-center font-bold">Cuaderno 5</span>
        {ejercicios.map((ejercicio) => (
          <button
            key={ejercicio.id}
            onClick={() => setActual(ejercicio.id)}
            className={
              ejercicio.id === actual
                ? "cursor-pointer rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white dark:bg-white dark:text-slate-900"
                : "cursor-pointer rounded-lg px-3 py-1.5 text-sm hover:bg-slate-200 dark:hover:bg-slate-800"
            }
          >
            {ejercicio.titulo}
          </button>
        ))}
      </nav>
      <elegido.Componente />
    </div>
  );
}
