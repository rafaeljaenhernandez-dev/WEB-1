import { useState } from "react";
import "./App.css";
import Boton from "./components/button.jsx";
import Saludo from "./components/saludo.jsx";
import FichaTripulante from "./components/fichaTripulante.jsx";
import Aplausometro from "./components/Aplausometro.jsx";
import Esclusa from "./components/Esclusa.jsx";
import Ranking from "./components/Ranking.jsx";
import { RANKING } from "./components/rankingDatos.js";
import Quiz from "./misiones/quiz/Quiz.jsx";
import AppHabitos from "./misiones/habitos/AppHabitos.jsx";
import Videoclub from "./misiones/videoclub/Videoclub.jsx";
import Juego from "./reto/Juego.jsx";
import Contador from "./components/Contador.jsx";

// Ejercicios del menú, en el orden en que se hicieron en clase
const ejercicios = [
  { id: "boton", titulo: "Botón" },
  { id: "saludo", titulo: "Saludo" },
  { id: "tripulacion", titulo: "Tripulación" },
  { id: "esclusa", titulo: "1.2 Esclusa" },
  { id: "ranking", titulo: "1.3 Ranking" },
  { id: "aplausometro", titulo: "Aplausómetro" },
  { id: "contador", titulo: "Contador" },
  { id: "quiz", titulo: "M1 · Trivial" },
  { id: "habitos", titulo: "M2 · Hábitos" },
  { id: "videoclub", titulo: "M3 · Videoclub" },
  { id: "memoria", titulo: "Reto jefe · Memoria Cósmica" },
];

export default function App() {
  const [actual, setActual] = useState("videoclub");

  return (
    <main className="app">
      <h1>Ejercicios de clase</h1>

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

      {actual === "boton" && <Boton />}

      {actual === "saludo" && <Saludo nombre="Rafa" apellido="Jaén" />}

      {actual === "tripulacion" && (
        <section>
          <h2>Tripulación</h2>
          <div className="fichas">
            <FichaTripulante nombre="Ripley" rol="Capitana" />
            <FichaTripulante nombre="Spock" rol="Oficial científico" especie="vulcana" />
            <FichaTripulante nombre="Chewbacca" rol="Copiloto" especie="wookiee" />
            <FichaTripulante nombre="Scotty" rol="Ingeniero jefe" />
          </div>
        </section>
      )}

      {actual === "esclusa" && (
        <section>
          <h2>Estado de la esclusa</h2>
          <Esclusa abierta={true} avisos={2} />
          <Esclusa abierta={false} avisos={0} />
          <Esclusa abierta={true} avisos={0} />
        </section>
      )}

      {actual === "ranking" && (
        <section>
          <h2>Ranking de la sala arcade</h2>
          <Ranking jugadores={RANKING} />
        </section>
      )}

      {actual === "aplausometro" && <Aplausometro />}

      {actual === "contador" && <Contador />}

      {actual === "quiz" && <Quiz />}

      {actual === "habitos" && <AppHabitos />}

      {actual === "videoclub" && <Videoclub />}

      {actual === "memoria" && <Juego />}
    </main>
  );
}
