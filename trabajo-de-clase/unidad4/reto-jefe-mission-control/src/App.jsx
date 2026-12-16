import FormularioTarea from "./components/FormularioTarea.jsx";
import ListaTareas from "./components/ListaTareas.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";

export default function App() {
  return (
    <main className="app">
      <header>
        <h1>🛰️ Mission Control</h1>
        <p className="suave">Tareas de la asociación de estudiantes de la U-tad</p>
      </header>
      <ErrorBoundary>
        <div className="panel">
          <div className="tarjeta">
            <FormularioTarea />
          </div>
          <ListaTareas />
        </div>
      </ErrorBoundary>
    </main>
  );
}
