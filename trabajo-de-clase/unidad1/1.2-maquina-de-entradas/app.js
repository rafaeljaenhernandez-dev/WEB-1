// 1.2 La máquina de entradas
// El precio por defecto (15) solo se usa si el argumento llega como undefined.
function crearEntrada(nombre, evento, precio = 15) {
  return `=============================
🎟️ ${evento}
Asistente: ${nombre}
Precio final: ${Math.round(precio * 1.1 * 100) / 100} €
=============================`;
}

// Comprobación del enunciado en la consola
console.log(crearEntrada("Ada Lovelace", "JS FEST 2026"));
console.log(crearEntrada("Alan Turing", "JS FEST 2026", 20));

const nombre = document.querySelector("#nombre");
const evento = document.querySelector("#evento");
const precio = document.querySelector("#precio");
const imprimir = document.querySelector("#imprimir");
const entrada = document.querySelector("#entrada");

function imprimirEntrada() {
  // Si el campo del precio está vacío se pasa undefined y entra el valor por defecto
  const valor = precio.value === "" ? undefined : Number(precio.value);
  entrada.textContent = crearEntrada(nombre.value, evento.value, valor);
}

imprimir.addEventListener("click", imprimirEntrada);
imprimirEntrada();
