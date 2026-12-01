import Cabecera from "./components/Cabecera.jsx";
import ComoFunciona from "./components/ComoFunciona.jsx";
import Portada from "./components/Portada.jsx";
import Problema from "./components/Problema.jsx";
import Semaforo from "./components/Semaforo.jsx";
import TiraBarrio from "./components/TiraBarrio.jsx";

export default function App() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <Portada />
        <TiraBarrio />
        <Problema />
        <Semaforo />
        <ComoFunciona />
      </main>
    </>
  );
}
