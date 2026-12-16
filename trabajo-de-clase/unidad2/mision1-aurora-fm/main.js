// main.js — demo de Aurora FM: encadena operaciones, guarda, recarga y lo comprueba
import {
  cancionesIniciales,
  agregar,
  eliminar,
  alternarFavorita,
  duracionTotal,
  ordenarPor,
  porGenero,
  crearInstantanea,
  guardar,
  cargar,
  apilar,
  deshacer,
  buscar,
} from "./playlist.js";

const salida = document.querySelector("#salida");

// Escribe en la consola y en la página a la vez
function mostrar(titulo, valor) {
  console.log(titulo, valor);
  const texto = typeof valor === "string" ? valor : JSON.stringify(valor, null, 1);
  salida.textContent += `▸ ${titulo}\n${texto}\n\n`;
}

const original = JSON.stringify(cancionesIniciales);

// 1. Operaciones básicas encadenadas
let historial = [];
let lista = cancionesIniciales;

historial = apilar(historial, lista);
lista = agregar(lista, { id: 6, titulo: "Árboles", artista: "Rosalía", genero: "pop", duracion: 190, favorita: false });
historial = apilar(historial, lista);
lista = alternarFavorita(lista, 1);
lista = eliminar(lista, 3);

mostrar("Lista tras agregar, marcar favorita la 1 y eliminar la 3", lista.map((c) => c.titulo));
mostrar("¿El original sigue igual?", JSON.stringify(cancionesIniciales) === original);

// 2. Consultas
mostrar("duracionTotal(cancionesIniciales)", duracionTotal(cancionesIniciales)); // 21:25
mostrar("ordenarPor(duracion)", ordenarPor(cancionesIniciales, "duracion").map((c) => `${c.titulo} (${c.duracion})`));
mostrar("porGenero", Object.keys(porGenero(cancionesIniciales)));

// 3. Instantánea independiente
const copia = crearInstantanea(cancionesIniciales);
copia[0].titulo = "CAMBIADO EN LA COPIA";
mostrar("Título 0 en la copia / en el original", `${copia[0].titulo} / ${cancionesIniciales[0].titulo}`);

// 4. Persistencia: guardar, volver a cargar y aguantar basura
guardar(lista);
mostrar("cargar() tras guardar", cargar().map((c) => c.titulo));
localStorage.setItem("aurora-fm", "{esto no es JSON");
mostrar("cargar() con basura en aurora-fm", cargar().length === cancionesIniciales.length ? "lista inicial, sin excepción" : "falló");
guardar(lista); // se deja guardada la buena (mírala en Application → Local Storage)

// Retos: deshacer y buscar
const paso = deshacer(historial);
mostrar("deshacer() recupera la lista anterior", paso.lista.map((c) => c.titulo));
mostrar('buscar("ARBOLES") sin tildes ni mayúsculas', buscar(lista, "ARBOLES").map((c) => c.titulo));
mostrar('buscar("queen")', buscar(lista, "queen").map((c) => c.titulo));
