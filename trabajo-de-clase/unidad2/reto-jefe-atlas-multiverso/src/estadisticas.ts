// Panel de estadísticas: se carga con import() dinámico solo cuando se pide
import type { Personaje } from "./tipos.ts";

export function recuentoPorEspecie(personajes: readonly Personaje[]): [string, number][] {
  const grupos = Object.groupBy(personajes, (p) => p.species);
  return Object.entries(grupos)
    .map(([especie, lista]): [string, number] => [especie, lista?.length ?? 0])
    .toSorted((a, b) => b[1] - a[1]);
}

export function pintarEstadisticas(contenedor: HTMLElement, personajes: readonly Personaje[]): void {
  if (personajes.length === 0) {
    contenedor.textContent = "Haz una búsqueda primero.";
    return;
  }
  const tabla = document.createElement("table");
  for (const [especie, total] of recuentoPorEspecie(personajes)) {
    const fila = tabla.insertRow();
    fila.insertCell().textContent = especie;
    fila.insertCell().textContent = String(total);
  }
  contenedor.replaceChildren(tabla);
}
