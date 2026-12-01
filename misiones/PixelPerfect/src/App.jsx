import Cabecera from "./components/Cabecera.jsx";
import ComoFunciona from "./components/ComoFunciona.jsx";
import Contacto from "./components/Contacto.jsx";
import Pie from "./components/Pie.jsx";
import Planes from "./components/Planes.jsx";
import Portada from "./components/Portada.jsx";
import Problema from "./components/Problema.jsx";
import Semaforo from "./components/Semaforo.jsx";
import TiraBarrio from "./components/TiraBarrio.jsx";
import { useTema } from "./hooks/useTema.js";

export default function App() {
  const { tema, alternar } = useTema();

  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:rounded-full focus:bg-verde focus:px-5 focus:py-3 focus:font-semibold focus:text-noche"
      >
        Saltar al contenido
      </a>
      <Cabecera tema={tema} alternarTema={alternar} />
      <main id="contenido">
        <Portada />
        <TiraBarrio />
        <Problema />
        <Semaforo />
        <ComoFunciona />
        <Planes />
        <Contacto />
      </main>
      <Pie />
    </>
  );
}
