// pokedex.js — módulo asíncrono contra la PokéAPI
// La plantilla traía "https://api.pokeapi.co" (incorrecta a propósito): la buena es esta.
const BASE = "https://pokeapi.co/api/v2";

export class ErrorPokedex extends Error {
  constructor(mensaje, codigo) {
    super(mensaje);
    this.name = "ErrorPokedex";
    this.codigo = codigo;
  }
}

// Reto: caché en un Map para no repetir peticiones (clave: la URL)
const cache = new Map();

// Reto: AbortController; si llega una señal, el fetch se cancela de verdad
async function pedir(url, senal) {
  if (cache.has(url)) return cache.get(url);

  let respuesta;
  try {
    respuesta = await fetch(url, { signal: senal });
  } catch (error) {
    if (error.name === "AbortError") throw new ErrorPokedex("Petición cancelada por tiempo", "TIMEOUT");
    throw new ErrorPokedex(`Fallo de red: ${error.message}`, "RED");
  }

  if (!respuesta.ok) {
    throw new ErrorPokedex(`La PokéAPI respondió ${respuesta.status}`, respuesta.status);
  }

  const datos = await respuesta.json();
  cache.set(url, datos);
  return datos;
}

export async function obtenerPokemon(nombre, senal) {
  const datos = await pedir(`${BASE}/pokemon/${nombre.toLowerCase()}`, senal);
  return {
    nombre: datos.name,
    id: datos.id,
    tipos: datos.types.map((t) => t.type.name),
    peso: datos.weight,
  };
}

// En paralelo: Promise.all rechaza en cuanto falla uno
export function obtenerEquipo(nombres) {
  return Promise.all(nombres.map((nombre) => obtenerPokemon(nombre)));
}

// Versión secuencial, solo para medir la diferencia
export async function obtenerEquipoSecuencial(nombres) {
  const equipo = [];
  for (const nombre of nombres) {
    equipo.push(await obtenerPokemon(nombre));
  }
  return equipo;
}

// Tolerante a fallos: allSettled nunca rechaza
export async function obtenerEquipoSeguro(nombres) {
  const resultados = await Promise.allSettled(nombres.map((nombre) => obtenerPokemon(nombre)));
  return {
    capturados: resultados.filter((r) => r.status === "fulfilled").map((r) => r.value),
    escapados: resultados
      .map((r, i) => ({ r, nombre: nombres[i] }))
      .filter(({ r }) => r.status === "rejected")
      .map(({ r, nombre }) => ({ nombre, motivo: r.reason.message })),
  };
}

// Sirve para cualquier promesa: gana la que termine antes
export function conTimeout(promesa, ms) {
  let id;
  const limite = new Promise((_, rechazar) => {
    id = setTimeout(() => rechazar(new ErrorPokedex(`Más de ${ms} ms`, "TIMEOUT")), ms);
  });
  return Promise.race([promesa, limite]).finally(() => clearTimeout(id));
}

// Reto: timeout que además cancela la petición con AbortController
export function obtenerPokemonConLimite(nombre, ms) {
  const control = new AbortController();
  const id = setTimeout(() => control.abort(), ms);
  return obtenerPokemon(nombre, control.signal).finally(() => clearTimeout(id));
}

// Reto: Promise.any con la especie en dos idiomas; se queda con la primera que llegue
export async function nombreDeEspecie(nombre) {
  const especie = await pedir(`${BASE}/pokemon-species/${nombre.toLowerCase()}`);
  const enIdioma = (idioma) =>
    new Promise((resolver, rechazar) => {
      const encontrado = especie.names.find((n) => n.language.name === idioma);
      if (encontrado) resolver(`${encontrado.name} (${idioma})`);
      else rechazar(new Error(`Sin nombre en ${idioma}`));
    });
  return Promise.any([enIdioma("es"), enIdioma("en")]);
}
