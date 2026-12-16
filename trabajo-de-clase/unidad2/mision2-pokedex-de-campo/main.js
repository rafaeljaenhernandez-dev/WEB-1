// main.js — demo de la Pokédex de campo (npm run demo, o node main.js)
import {
  ErrorPokedex,
  obtenerPokemon,
  obtenerEquipo,
  obtenerEquipoSecuencial,
  obtenerEquipoSeguro,
  conTimeout,
  obtenerPokemonConLimite,
  nombreDeEspecie,
} from "./pokedex.js";

const EQUIPO = ["pikachu", "charizard", "bulbasaur", "gengar", "snorlax", "lucario"];
const OTRO_EQUIPO = ["eevee", "mewtwo", "gyarados", "dragonite", "lapras", "jigglypuff"];

// 1. Consulta básica
console.log(await obtenerPokemon("pikachu"));

// 2. Errores con clase: un 404 se distingue de un fallo de red
try {
  await obtenerPokemon("misingno");
} catch (error) {
  if (error instanceof ErrorPokedex) {
    console.log(`ErrorPokedex con código ${error.codigo}: ${error.message}`);
  } else {
    throw error;
  }
}

// 3. Paralelo frente a secuencial (equipos distintos para que la caché no haga trampa)
console.time("secuencial");
await obtenerEquipoSecuencial(EQUIPO);
console.timeEnd("secuencial");

console.time("Promise.all");
await obtenerEquipo(OTRO_EQUIPO);
console.timeEnd("Promise.all");
// Medición del 2026-12-16: secuencial ≈ 243 ms, Promise.all ≈ 160 ms (las 6 peticiones a la vez)

// 4. Tolerante a fallos
const { capturados, escapados } = await obtenerEquipoSeguro(["pikachu", "misingno", "eevee"]);
console.log(`Capturados: ${capturados.length} · Escapados: ${escapados.length}`, escapados);

// 5. conTimeout sirve con cualquier promesa, no solo con la Pokédex
const lenta = new Promise((resolver) => setTimeout(() => resolver("tarde"), 5000));
try {
  await conTimeout(lenta, 4000);
} catch (error) {
  console.log("conTimeout con una promesa cualquiera:", error.message);
}
console.log("Con margen:", (await conTimeout(obtenerPokemon("eevee"), 4000)).nombre);

// Retos
try {
  await obtenerPokemonConLimite("ditto", 1); // 1 ms: la petición se aborta de verdad
} catch (error) {
  console.log("AbortController:", error.codigo, error.message);
}
console.log("Promise.any:", await nombreDeEspecie("pikachu"));
console.log("Caché: segunda consulta de pikachu sin petición →", (await obtenerPokemon("pikachu")).id);
