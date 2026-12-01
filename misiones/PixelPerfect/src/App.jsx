import Cabecera from "./components/Cabecera.jsx";
import Portada from "./components/Portada.jsx";
import TiraBarrio from "./components/TiraBarrio.jsx";

export default function App() {
  return (
    <>
      <Cabecera />
      <main id="contenido">
        <Portada />
        <TiraBarrio />
      </main>
    </>
  );
}
