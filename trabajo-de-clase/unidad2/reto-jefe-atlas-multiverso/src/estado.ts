import type { Favorito, Personaje } from "./tipos.ts";

const CLAVE = "atlas-favoritos";

export function cargarFavoritos(): Favorito[] {
  try {
    const texto = localStorage.getItem(CLAVE);
    const datos: unknown = texto ? JSON.parse(texto) : [];
    return Array.isArray(datos) ? (datos as Favorito[]) : [];
  } catch {
    return [];
  }
}

function guardarFavoritos(favoritos: readonly Favorito[]): void {
  localStorage.setItem(CLAVE, JSON.stringify(favoritos));
}

export function esFavorito(favoritos: readonly Favorito[], id: number): boolean {
  return favoritos.some((f) => f.id === id);
}

// Inmutable: devuelve una lista nueva y la deja guardada
export function alternarFavorito(favoritos: readonly Favorito[], personaje: Personaje): Favorito[] {
  const nuevos = esFavorito(favoritos, personaje.id)
    ? favoritos.filter((f) => f.id !== personaje.id)
    : [...favoritos, { id: personaje.id, name: personaje.name, species: personaje.species, image: personaje.image }];
  guardarFavoritos(nuevos);
  return nuevos;
}

export function favoritosOrdenados(favoritos: readonly Favorito[]): Favorito[] {
  return favoritos.toSorted((a, b) => a.name.localeCompare(b.name));
}
