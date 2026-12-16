import { useActionState, useEffect, useReducer } from "react";
import Tablero from "./Tablero.jsx";
import Marcador from "./Marcador.jsx";
import { NIVELES, crearEstadoInicial, hayVictoria, reducer } from "./logica.js";
import "./memoria.css";

const CLAVE_RECORD = "memoria-cosmica-records";

function leerRecords() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_RECORD)) ?? {};
  } catch {
    return {};
  }
}

// Simula guardar en un servidor (adelanto de la U4): tarda un poco a propósito
async function guardarPuntuacion(anterior, formData) {
  await new Promise((resolver) => setTimeout(resolver, 700));
  const alias = formData.get("alias").trim();
  return alias === "" ? "Escribe un alias." : `Puntuación de ${alias} guardada ✔`;
}

export default function Juego() {
  const [estado, dispatch] = useReducer(reducer, "normal", crearEstadoInicial);
  const [mensaje, guardar, guardando] = useActionState(guardarPuntuacion, "");

  // Datos derivados en cada render, no estado
  const victoria = hayVictoria(estado);
  const empezada = estado.movimientos > 0 || estado.destapadas.length > 0;
  const nivel = NIVELES[estado.nivel];

  // Récord por nivel (menos movimientos): si se acaba de ganar mejorándolo,
  // el que se muestra ya es el nuevo
  const guardado = leerRecords()[estado.nivel];
  const record =
    victoria && (guardado === undefined || estado.movimientos < guardado) ? estado.movimientos : guardado;

  // Al tener dos destapadas, espera 800 ms y resuelve; la limpieza cancela el timeout
  useEffect(() => {
    if (estado.destapadas.length !== 2) return;
    const id = setTimeout(() => dispatch({ type: "resolverTurno" }), 800);
    return () => clearTimeout(id);
  }, [estado.destapadas]);

  // Cronómetro: solo corre con la partida en marcha y sin victoria
  useEffect(() => {
    if (!empezada || victoria) return;
    const id = setInterval(() => dispatch({ type: "tic" }), 1000);
    return () => clearInterval(id);
  }, [empezada, victoria]);

  // Sincroniza el récord con localStorage (sistema externo) al ganar
  useEffect(() => {
    if (!victoria) return;
    const actuales = leerRecords();
    const anterior = actuales[estado.nivel];
    if (anterior === undefined || estado.movimientos < anterior) {
      localStorage.setItem(CLAVE_RECORD, JSON.stringify({ ...actuales, [estado.nivel]: estado.movimientos }));
    }
  }, [victoria, estado.nivel, estado.movimientos]);

  return (
    <section className="memoria">
      <h2>🧠 Memoria Cósmica</h2>

      <div className="niveles">
        {Object.entries(NIVELES).map(([clave, datos]) => (
          <button
            key={clave}
            className={clave === estado.nivel ? "activo" : ""}
            onClick={() => dispatch({ type: "reiniciar", nivel: clave })}
          >
            {datos.nombre}
          </button>
        ))}
      </div>

      <Marcador movimientos={estado.movimientos} segundos={estado.segundos} record={record} />

      <Tablero estado={estado} columnas={nivel.columnas} onDestapar={(id) => dispatch({ type: "destapar", id })} />

      {victoria && (
        <div className="victoria">
          <p>
            🎉 ¡Todas las parejas en {estado.movimientos} movimientos y {estado.segundos} s!
          </p>
          <form action={guardar}>
            <input name="alias" placeholder="Tu alias" />
            <button disabled={guardando}>{guardando ? "Guardando…" : "Guardar puntuación"}</button>
          </form>
          {mensaje && <p>{mensaje}</p>}
        </div>
      )}

      <button onClick={() => dispatch({ type: "reiniciar" })}>↺ Reiniciar</button>
    </section>
  );
}
