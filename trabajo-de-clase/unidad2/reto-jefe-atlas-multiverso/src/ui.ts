import type { Favorito, Personaje } from "./tipos.ts";
import { esFavorito } from "./estado.ts";

const ESTADOS: Record<Personaje["status"], string> = {
  Alive: "🟢 Vivo",
  Dead: "🔴 Muerto",
  unknown: "⚪ Desconocido",
};

export function pintarEstado(elemento: HTMLElement, texto: string, tipo: "info" | "error" = "info"): void {
  elemento.textContent = texto;
  elemento.className = `estado ${tipo}`;
}

export function pintarTarjetas(
  contenedor: HTMLElement,
  personajes: readonly Personaje[],
  favoritos: readonly Favorito[],
): void {
  const tarjetas = personajes.map((personaje) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const imagen = document.createElement("img");
    imagen.src = personaje.image;
    imagen.alt = personaje.name;
    imagen.loading = "lazy";

    const nombre = document.createElement("h3");
    nombre.textContent = personaje.name;

    const datos = document.createElement("p");
    datos.textContent = `${personaje.species} · ${ESTADOS[personaje.status]}`;

    const estrella = document.createElement("button");
    estrella.type = "button";
    estrella.className = "estrella";
    estrella.dataset.id = String(personaje.id);
    const marcado = esFavorito(favoritos, personaje.id);
    estrella.textContent = marcado ? "⭐" : "☆";
    estrella.setAttribute("aria-label", marcado ? `Quitar ${personaje.name} de favoritos` : `Añadir ${personaje.name} a favoritos`);

    tarjeta.append(imagen, nombre, datos, estrella);
    return tarjeta;
  });
  contenedor.replaceChildren(...tarjetas);
}

export function pintarFavoritos(lista: HTMLElement, favoritos: readonly Favorito[]): void {
  if (favoritos.length === 0) {
    const vacio = document.createElement("li");
    vacio.textContent = "Todavía no hay favoritos.";
    lista.replaceChildren(vacio);
    return;
  }
  lista.replaceChildren(
    ...favoritos.map((favorito) => {
      const item = document.createElement("li");
      item.textContent = `${favorito.name} (${favorito.species})`;
      return item;
    }),
  );
}
