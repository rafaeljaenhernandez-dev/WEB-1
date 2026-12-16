import "./style.css";
import type { Favorito, Personaje } from "./tipos.ts";
import { ClienteApi } from "./api.ts";
import { alternarFavorito, cargarFavoritos, favoritosOrdenados } from "./estado.ts";
import { pintarEstado, pintarFavoritos, pintarTarjetas } from "./ui.ts";

// Busca un elemento y falla pronto si el HTML no lo tiene
function elemento<T extends HTMLElement>(selector: string): T {
  const encontrado = document.querySelector<T>(selector);
  if (!encontrado) throw new Error(`Falta ${selector} en el HTML`);
  return encontrado;
}

const buscador = elemento<HTMLFormElement>("#buscador");
const entrada = elemento<HTMLInputElement>("#texto");
const estadoTexto = elemento<HTMLParagraphElement>("#estado");
const resultados = elemento<HTMLElement>("#resultados");
const paginacion = elemento<HTMLElement>("#paginacion");
const anterior = elemento<HTMLButtonElement>("#anterior");
const siguiente = elemento<HTMLButtonElement>("#siguiente");
const paginaTexto = elemento<HTMLSpanElement>("#pagina");
const listaFavoritos = elemento<HTMLOListElement>("#favoritos");
const botonEstadisticas = elemento<HTMLButtonElement>("#ver-estadisticas");
const cajaEstadisticas = elemento<HTMLDivElement>("#estadisticas");

const cliente = new ClienteApi();

// Estado centralizado de la app
const estado: {
  texto: string;
  pagina: number;
  paginas: number;
  personajes: Personaje[];
  favoritos: Favorito[];
} = {
  texto: "",
  pagina: 1,
  paginas: 0,
  personajes: [],
  favoritos: cargarFavoritos(),
};

function refrescarFavoritos(): void {
  pintarFavoritos(listaFavoritos, favoritosOrdenados(estado.favoritos));
}

async function buscar(texto: string, pagina: number, guardarEnHistorial = true): Promise<void> {
  if (texto.trim() === "") {
    pintarEstado(estadoTexto, "Escribe al menos una letra.", "error");
    return;
  }

  pintarEstado(estadoTexto, "Buscando en el multiverso…");
  const resultado = await cliente.buscar(texto, pagina);

  if (!resultado.ok) {
    estado.personajes = [];
    resultados.replaceChildren();
    paginacion.hidden = true;
    pintarEstado(estadoTexto, resultado.mensaje, "error");
    return;
  }

  const { info, results } = resultado.respuesta;
  estado.texto = texto;
  estado.pagina = pagina;
  estado.paginas = info.pages;
  estado.personajes = results;

  pintarTarjetas(resultados, results, estado.favoritos);
  pintarEstado(estadoTexto, `${info.count} personajes · peticiones a la API: ${cliente.peticiones}`);

  paginacion.hidden = info.pages <= 1;
  paginaTexto.textContent = `Página ${pagina} de ${info.pages}`;
  anterior.disabled = info.prev === null;
  siguiente.disabled = info.next === null;

  // Reto: enrutado con history.pushState (la búsqueda queda en la URL)
  if (guardarEnHistorial) {
    const parametros = new URLSearchParams({ q: texto, pagina: String(pagina) });
    history.pushState({ texto, pagina }, "", `?${parametros}`);
  }
}

buscador.addEventListener("submit", (evento) => {
  evento.preventDefault();
  void buscar(entrada.value, 1);
});

anterior.addEventListener("click", () => void buscar(estado.texto, estado.pagina - 1));
siguiente.addEventListener("click", () => void buscar(estado.texto, estado.pagina + 1));

// Delegación: un solo listener para todas las estrellas
resultados.addEventListener("click", (evento) => {
  const boton = (evento.target as HTMLElement).closest<HTMLButtonElement>(".estrella");
  if (!boton) return;
  const personaje = estado.personajes.find((p) => p.id === Number(boton.dataset.id));
  if (!personaje) return;
  estado.favoritos = alternarFavorito(estado.favoritos, personaje);
  pintarTarjetas(resultados, estado.personajes, estado.favoritos);
  refrescarFavoritos();
});

// Reto: import() dinámico del panel de estadísticas
botonEstadisticas.addEventListener("click", async () => {
  const { pintarEstadisticas } = await import("./estadisticas.ts");
  pintarEstadisticas(cajaEstadisticas, estado.personajes);
});

// Atrás/adelante del navegador
window.addEventListener("popstate", () => {
  const parametros = new URLSearchParams(location.search);
  const texto = parametros.get("q");
  if (texto) {
    entrada.value = texto;
    void buscar(texto, Number(parametros.get("pagina") ?? 1), false);
  }
});

// Arranque: favoritos guardados y, si la URL trae búsqueda, se repite
refrescarFavoritos();
const inicial = new URLSearchParams(location.search).get("q");
if (inicial) {
  entrada.value = inicial;
  void buscar(inicial, Number(new URLSearchParams(location.search).get("pagina") ?? 1), false);
}
