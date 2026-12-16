// Reto jefe · Caza al bug (whack-a-mole en JavaScript puro)
const DURACION = 30; // segundos
const CASILLAS = 9;

const tablero = document.querySelector("#tablero");
const botonJugar = document.querySelector("#jugar");
const puntosTexto = document.querySelector("#puntos");
const tiempoTexto = document.querySelector("#tiempo");
const recordTexto = document.querySelector("#record");
const mensaje = document.querySelector("#mensaje");

// Todo el estado de la partida en un objeto
const estado = {
  jugando: false,
  puntos: 0,
  tiempo: DURACION,
  record: 0,
  casillaBug: -1,
  dorado: false,
  temporizadorBug: null,
  temporizadorReloj: null,
};

// Crea las 9 casillas una sola vez
function crearTablero() {
  for (let i = 0; i < CASILLAS; i++) {
    const casilla = document.createElement("button");
    casilla.type = "button";
    casilla.className = "casilla";
    casilla.dataset.indice = i;
    tablero.append(casilla);
  }
}

function actualizarMarcador() {
  puntosTexto.textContent = estado.puntos;
  tiempoTexto.textContent = estado.tiempo;
  recordTexto.textContent = estado.record;
}

function quitarBug() {
  for (const casilla of tablero.children) {
    casilla.textContent = "";
    casilla.classList.remove("con-bug", "dorado");
  }
  estado.casillaBug = -1;
}

// Reto: dificultad creciente; cada 10 s el bug dura menos en pantalla
function duracionBug() {
  const transcurrido = DURACION - estado.tiempo;
  if (transcurrido >= 20) return 500;
  if (transcurrido >= 10) return 700;
  return 950;
}

function aparecerBug() {
  if (!estado.jugando) return;

  quitarBug();
  let nueva = Math.floor(Math.random() * CASILLAS);
  // Que no repita casilla dos veces seguidas
  while (nueva === estado.casillaBug) {
    nueva = Math.floor(Math.random() * CASILLAS);
  }

  estado.casillaBug = nueva;
  estado.dorado = Math.random() < 0.1; // Reto: bug dorado
  const casilla = tablero.children[nueva];
  casilla.textContent = estado.dorado ? "✨" : "🐛";
  casilla.classList.add("con-bug");
  if (estado.dorado) casilla.classList.add("dorado");

  // setTimeout encadenado: esta función programa la siguiente
  estado.temporizadorBug = setTimeout(aparecerBug, duracionBug());
}

function golpear(evento) {
  const casilla = evento.target.closest(".casilla");
  if (!casilla || !estado.jugando) return;

  if (Number(casilla.dataset.indice) === estado.casillaBug) {
    estado.puntos += estado.dorado ? 5 : 1;
    quitarBug();
  } else {
    estado.puntos = Math.max(0, estado.puntos - 1);
  }
  actualizarMarcador();
}

function finDePartida() {
  estado.jugando = false;
  clearTimeout(estado.temporizadorBug);
  clearInterval(estado.temporizadorReloj);
  quitarBug();

  if (estado.puntos > estado.record) {
    estado.record = estado.puntos;
  }
  actualizarMarcador();

  if (estado.puntos >= 25) {
    mensaje.textContent = `🏆 ${estado.puntos} puntos: depuradora legendaria.`;
  } else if (estado.puntos >= 12) {
    mensaje.textContent = `👍 ${estado.puntos} puntos: buen trabajo de QA.`;
  } else {
    mensaje.textContent = `🐛 ${estado.puntos} puntos: los bugs han ganado esta vez.`;
  }
  botonJugar.disabled = false;
}

function avanzarReloj() {
  estado.tiempo--;
  actualizarMarcador();
  if (estado.tiempo <= 0) {
    finDePartida();
  }
}

function empezarPartida() {
  // Evita dos partidas a la vez por doble clic
  if (estado.jugando) return;

  estado.jugando = true;
  estado.puntos = 0;
  estado.tiempo = DURACION;
  botonJugar.disabled = true;
  mensaje.textContent = "¡A cazar!";
  actualizarMarcador();

  estado.temporizadorReloj = setInterval(avanzarReloj, 1000);
  aparecerBug();
}

crearTablero();
actualizarMarcador();
// Un solo listener en el tablero (delegación)
tablero.addEventListener("click", golpear);
botonJugar.addEventListener("click", empezarPartida);
