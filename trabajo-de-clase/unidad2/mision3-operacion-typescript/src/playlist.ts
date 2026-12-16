// playlist.ts — el módulo de Aurora FM con todas las firmas tipadas
import type { Cancion, CampoOrden, Resultado } from "./tipos.ts";

export const cancionesIniciales: readonly Cancion[] = [
  { id: 1, titulo: "Midnight City", artista: "M83", genero: "synthpop", duracion: 243, favorita: false },
  { id: 2, titulo: "Bohemian Rhapsody", artista: "Queen", genero: "rock", duracion: 354, favorita: true },
  { id: 3, titulo: "Clair de Lune", artista: "Debussy", genero: "clásica", duracion: 300, favorita: false },
  { id: 4, titulo: "Take On Me", artista: "a-ha", genero: "synthpop", duracion: 225, favorita: false },
  { id: 5, titulo: "Für Elise", artista: "Beethoven", genero: "clásica", duracion: 163, favorita: false },
];

const CLAVE = "aurora-fm";

export function agregar(lista: readonly Cancion[], cancion: Cancion): Cancion[] {
  return [...lista, cancion];
}

export function eliminar(lista: readonly Cancion[], id: number): Cancion[] {
  return lista.filter((cancion) => cancion.id !== id);
}

export function alternarFavorita(lista: readonly Cancion[], id: number): Cancion[] {
  return lista.map((cancion) =>
    cancion.id === id ? { ...cancion, favorita: !cancion.favorita } : cancion,
  );
}

export function duracionTotal(lista: readonly Cancion[]): string {
  const segundos = lista.reduce((total, cancion) => total + cancion.duracion, 0);
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return `${String(minutos).padStart(2, "0")}:${String(resto).padStart(2, "0")}`;
}

export function ordenarPor(lista: readonly Cancion[], campo: CampoOrden): Cancion[] {
  return lista.toSorted((a, b) => {
    const x = a[campo];
    const y = b[campo];
    if (typeof x === "number" && typeof y === "number") return x - y;
    return String(x).localeCompare(String(y));
  });
}

// Reto: no todos los géneros tienen por qué existir, de ahí el Partial
export function porGenero(lista: readonly Cancion[]): Partial<Record<string, Cancion[]>> {
  return Object.groupBy(lista, (cancion) => cancion.genero);
}

export function crearInstantanea(lista: readonly Cancion[]): Cancion[] {
  return structuredClone([...lista]);
}

export function guardar(lista: readonly Cancion[]): void {
  localStorage.setItem(CLAVE, JSON.stringify(lista));
}

// Reto: cargar devuelve un Resultado en vez de esconder el error
export function cargar(): Resultado<Cancion[]> {
  const texto = localStorage.getItem(CLAVE);
  if (texto === null) return { ok: true, valor: [...cancionesIniciales] };
  try {
    // Frontera de confianza: JSON.parse devuelve any, se afirma el tipo aquí y solo aquí
    const datos = JSON.parse(texto) as Cancion[];
    if (!Array.isArray(datos)) return { ok: false, error: "Lo guardado no es una lista" };
    return { ok: true, valor: datos };
  } catch {
    return { ok: false, error: "JSON corrupto en aurora-fm" };
  }
}

// Genérico propio: funciona con cualquier tipo de lista
export function ultima<T>(lista: readonly T[]): T | undefined {
  return lista[lista.length - 1];
}
