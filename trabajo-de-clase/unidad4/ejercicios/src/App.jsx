import { useState } from "react";
import Newsletter from "./nivel1/Newsletter.jsx";
import FetchBalas from "./nivel1/FetchBalas.jsx";
import Inscripcion from "./mision1-hackutad/Inscripcion.jsx";
import TiendaLab from "./mision2-tiendalab/TiendaLab.jsx";
import Agora from "./mision3-agora/Agora.jsx";

// Ejercicios del menú, en el orden de las diapositivas
const ejercicios = [
  { id: "newsletter", titulo: "1.2 Newsletter", Componente: Newsletter },
  { id: "fetch", titulo: "1.3 y 1.4 Fetch y DevTools", Componente: FetchBalas },
  { id: "hackutad", titulo: "M1 · HackU-tad 2026", Componente: Inscripcion },
  { id: "tiendalab", titulo: "M2 · TiendaLab", Componente: TiendaLab },
  { id: "agora", titulo: "M3 · Ágora", Componente: Agora },
];

export default function App() {
  const [actual, setActual] = useState(ejercicios[0]?.id);
  const elegido = ejercicios.find((ejercicio) => ejercicio.id === actual);

  return (
    <main className="app">
      <h1>Cuaderno 4 · Formularios y peticiones HTTP</h1>
      <nav className="menu">
        {ejercicios.map((ejercicio) => (
          <button
            key={ejercicio.id}
            className={ejercicio.id === actual ? "activo" : ""}
            onClick={() => setActual(ejercicio.id)}
          >
            {ejercicio.titulo}
          </button>
        ))}
      </nav>
      {elegido && <elegido.Componente />}
    </main>
  );
}
