// playlist.js — módulo de Aurora FM: ninguna función modifica sus argumentos

export const cancionesIniciales = [
  { id: 1, titulo: "Midnight City", artista: "M83", genero: "synthpop", duracion: 243, favorita: false },
  { id: 2, titulo: "Bohemian Rhapsody", artista: "Queen", genero: "rock", duracion: 354, favorita: true },
  { id: 3, titulo: "Clair de Lune", artista: "Debussy", genero: "clásica", duracion: 300, favorita: false },
  { id: 4, titulo: "Take On Me", artista: "a-ha", genero: "synthpop", duracion: 225, favorita: false },
  { id: 5, titulo: "Für Elise", artista: "Beethoven", genero: "clásica", duracion: 163, favorita: false },
];

const CLAVE = "aurora-fm";

// ---- Operaciones básicas: siempre devuelven un array nuevo ----

export function agregar(lista, cancion) {
  return [...lista, cancion];
}

export function eliminar(lista, id) {
  return lista.filter((cancion) => cancion.id !== id);
}

export function alternarFavorita(lista, id) {
  return lista.map((cancion) =>
    cancion.id === id ? { ...cancion, favorita: !cancion.favorita } : cancion,
  );
}

// ---- Consultas ----

// Suma de segundos con reduce y formato "mm:ss"
export function duracionTotal(lista) {
  const segundos = lista.reduce((total, cancion) => total + cancion.duracion, 0);
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return `${String(minutos).padStart(2, "0")}:${String(resto).padStart(2, "0")}`;
}

// toSorted no toca la lista original (sort sí la mutaría)
export function ordenarPor(lista, campo) {
  return lista.toSorted((a, b) => {
    if (typeof a[campo] === "number") return a[campo] - b[campo];
    return String(a[campo]).localeCompare(String(b[campo]));
  });
}

export function porGenero(lista) {
  return Object.groupBy(lista, (cancion) => cancion.genero);
}

// ---- Instantáneas ----

// structuredClone copia en profundidad: los objetos de dentro tampoco se comparten
export function crearInstantanea(lista) {
  return structuredClone(lista);
}

// ---- Persistencia ----

export function guardar(lista) {
  localStorage.setItem(CLAVE, JSON.stringify(lista));
}

export function cargar() {
  try {
    const texto = localStorage.getItem(CLAVE);
    if (texto === null) return cancionesIniciales;
    const datos = JSON.parse(texto);
    return Array.isArray(datos) ? datos : cancionesIniciales;
  } catch {
    // JSON corrupto: se vuelve a la lista inicial sin lanzar nada
    return cancionesIniciales;
  }
}

// ---- Retos extra ----

// deshacer: historial de instantáneas; devuelve la anterior y el historial sin ella
export function apilar(historial, lista) {
  return [...historial, crearInstantanea(lista)];
}

export function deshacer(historial) {
  if (historial.length === 0) return { lista: null, historial };
  return { lista: historial.at(-1), historial: historial.slice(0, -1) };
}

// Quita tildes y pasa a minúsculas para comparar
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function buscar(lista, texto) {
  const buscado = normalizar(texto);
  return lista.filter(
    (cancion) =>
      normalizar(cancion.titulo).includes(buscado) || normalizar(cancion.artista).includes(buscado),
  );
}
