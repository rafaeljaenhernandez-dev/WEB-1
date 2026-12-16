import "./style.css";
import {
  cancionesIniciales,
  agregar,
  alternarFavorita,
  duracionTotal,
  ordenarPor,
  porGenero,
  guardar,
  cargar,
  ultima,
} from "./playlist.ts";

const salida = document.querySelector<HTMLPreElement>("#salida");

function mostrar(titulo: string, valor: unknown): void {
  console.log(titulo, valor);
  if (salida) {
    const texto = typeof valor === "string" ? valor : JSON.stringify(valor);
    salida.textContent += `▸ ${titulo}\n${texto}\n\n`;
  }
}

let lista = agregar(cancionesIniciales, {
  id: 6,
  titulo: "Árboles",
  artista: "Rosalía",
  genero: "pop",
  duracion: 190,
  favorita: false,
});
lista = alternarFavorita(lista, 1);

mostrar("duracionTotal(cancionesIniciales)", duracionTotal(cancionesIniciales));
mostrar("ordenarPor(lista, 'duracion')", ordenarPor(lista, "duracion").map((c) => c.titulo));
mostrar("porGenero", Object.keys(porGenero(lista)));
mostrar("ultima<Cancion>", ultima(lista)?.titulo);
mostrar("ultima<string>", ultima(["do", "re", "mi"]));

guardar(lista);
const cargado = cargar();
mostrar("cargar()", cargado.ok ? `${cargado.valor.length} canciones` : cargado.error);

localStorage.setItem("aurora-fm", "{basura");
const roto = cargar();
mostrar("cargar() con basura", roto.ok ? "¿?" : `error controlado: ${roto.error}`);
guardar(lista);

// ---- Rompe cosas a propósito (fase 4) ----
// Se dejan comentadas para que npm run build compile. Mensajes exactos del editor:
//
// ordenarPor(lista, "precio");
//   Argument of type '"precio"' is not assignable to parameter of type 'CampoOrden'.
//
// lista[0].id = 99;
//   Cannot assign to 'id' because it is a read-only property.
//
// agregar(lista, { id: 7, titulo: "Sin duración", artista: "Nadie", genero: "pop", favorita: false });
//   Property 'duracion' is missing in type '{ id: number; titulo: string; artista: string; genero: string; favorita: false; }' but required in type 'Cancion'.
