// Lógica de Memoria Cósmica: sin React, solo funciones puras
const EMOJIS = ["🪐", "🌙", "☄️", "🚀", "🛸", "🌟", "👽", "🌌", "🔭", "🌍", "🌞", "🛰️"];

export const NIVELES = {
  facil: { nombre: "Fácil (4×3)", columnas: 4, parejas: 6 },
  normal: { nombre: "Normal (4×4)", columnas: 4, parejas: 8 },
  dificil: { nombre: "Difícil (6×4)", columnas: 6, parejas: 12 },
};

// Fisher-Yates sobre una copia: no muta el array recibido
function barajar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function crearMazo(parejas = 8) {
  const elegidos = EMOJIS.slice(0, parejas);
  const cartas = [...elegidos, ...elegidos].map((emoji, i) => ({ id: i, emoji, resuelta: false }));
  return barajar(cartas);
}

export function crearEstadoInicial(nivel = "normal") {
  return {
    nivel,
    cartas: crearMazo(NIVELES[nivel].parejas),
    destapadas: [],
    movimientos: 0,
    segundos: 0,
  };
}

// Datos derivados: no se guardan en el estado
export const estaBocaArriba = (estado, carta) => carta.resuelta || estado.destapadas.includes(carta.id);
export const hayVictoria = (estado) => estado.cartas.every((carta) => carta.resuelta);
export const tableroBloqueado = (estado) => estado.destapadas.length === 2;

export function reducer(estado, accion) {
  switch (accion.type) {
    case "destapar": {
      const carta = estado.cartas.find((c) => c.id === accion.id);
      // Sin trampas: ni una tercera carta, ni repetir la misma, ni una resuelta
      if (!carta || carta.resuelta || tableroBloqueado(estado) || estado.destapadas.includes(carta.id)) {
        return estado;
      }
      return { ...estado, destapadas: [...estado.destapadas, carta.id] };
    }

    case "resolverTurno": {
      const [a, b] = estado.destapadas.map((id) => estado.cartas.find((c) => c.id === id));
      const pareja = a.emoji === b.emoji;
      return {
        ...estado,
        cartas: pareja
          ? estado.cartas.map((c) => (c.id === a.id || c.id === b.id ? { ...c, resuelta: true } : c))
          : estado.cartas,
        destapadas: [],
        movimientos: estado.movimientos + 1,
      };
    }

    case "tic":
      return { ...estado, segundos: estado.segundos + 1 };

    case "reiniciar":
      return crearEstadoInicial(accion.nivel ?? estado.nivel);

    default:
      return estado;
  }
}
