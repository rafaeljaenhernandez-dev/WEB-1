// La tarjeta holográfica (Misión 3 del cuaderno 1)
const tarjeta = document.querySelector("#tarjeta");
const nombre = document.querySelector("#nombre");
const lema = document.querySelector("#lema");
const visitas = document.querySelector("#visitas");
const entradaNombre = document.querySelector("#entrada-nombre");
const cambiarTema = document.querySelector("#cambiar-tema");
const temaActualTexto = document.querySelector("#tema-actual");

const LEMA_NORMAL = "Construyendo la web, nodo a nodo.";
const LEMA_SECRETO = "✨ Modo holograma desbloqueado";

// El alternador: closure con el índice privado
function crearAlternador(temas) {
  let indice = 0;
  return function siguiente() {
    indice = (indice + 1) % temas.length;
    return temas[indice];
  };
}

const temas = ["aurora", "neon", "solar", "glaciar"];
const siguienteTema = crearAlternador(temas);
let temaActual = temas[0];

// Dos alternadores con arrays distintos no se pisan (comprobación en consola)
const alternadorA = crearAlternador(["a", "b"]);
const alternadorB = crearAlternador(["x", "y", "z"]);
console.log(alternadorA(), alternadorB(), alternadorA(), alternadorB()); // b y a z

let contadorVisitas = 0;
let secretoActivo = false;

function aplicarSiguienteTema() {
  tarjeta.classList.remove(`tema-${temaActual}`);
  temaActual = siguienteTema();
  tarjeta.classList.add(`tema-${temaActual}`);
  temaActualTexto.textContent = `Tema: ${temaActual}`;
}

tarjeta.addEventListener("mouseover", () => {
  tarjeta.classList.add("brillo");
});

tarjeta.addEventListener("mouseout", (evento) => {
  // mouseout también salta al pasar a un hijo: solo cuenta al salir de la tarjeta
  if (tarjeta.contains(evento.relatedTarget)) return;
  tarjeta.classList.remove("brillo");
});

// Reto: contador de visitas (una por cada entrada del ratón)
tarjeta.addEventListener("mouseenter", () => {
  contadorVisitas++;
  visitas.textContent = `Visitas holográficas: ${contadorVisitas}`;
});

entradaNombre.addEventListener("input", () => {
  const texto = entradaNombre.value.trim();
  nombre.textContent = texto === "" ? "Tu nombre" : texto;
});

cambiarTema.addEventListener("click", aplicarSiguienteTema);

// Reto: doble clic alterna el lema
tarjeta.addEventListener("dblclick", () => {
  secretoActivo = !secretoActivo;
  lema.textContent = secretoActivo ? LEMA_SECRETO : LEMA_NORMAL;
});

document.addEventListener("keydown", (evento) => {
  // No se dispara mientras se escribe el nombre
  if (evento.target === entradaNombre) return;

  if (evento.key === "h" || evento.key === "H") {
    secretoActivo = true;
    lema.textContent = LEMA_SECRETO;
  }

  // Reto: la flecha derecha reutiliza el alternador
  if (evento.key === "ArrowRight") {
    aplicarSiguienteTema();
  }
});
