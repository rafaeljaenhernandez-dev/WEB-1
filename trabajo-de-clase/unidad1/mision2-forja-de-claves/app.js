// La forja de claves (Misión 2 del cuaderno 1)
const LETRAS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMEROS = "0123456789";
const SIMBOLOS = "!@#$%&*?";

// Devuelve un carácter al azar de un texto
function caracterAlAzar(texto) {
  return texto[Math.floor(Math.random() * texto.length)];
}

// Función pura: no toca el DOM y siempre devuelve un string
function forjarClave(longitud, usarNumeros, usarSimbolos) {
  const grupos = [LETRAS];
  if (usarNumeros) grupos.push(NUMEROS);
  if (usarSimbolos) grupos.push(SIMBOLOS);

  const alfabeto = grupos.join("");

  // Reto: un carácter de cada grupo elegido
  const caracteres = grupos.map((grupo) => caracterAlAzar(grupo));
  while (caracteres.length < longitud) {
    caracteres.push(caracterAlAzar(alfabeto));
  }

  // Se barajan para que los obligatorios no queden siempre al principio
  for (let i = caracteres.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [caracteres[i], caracteres[j]] = [caracteres[j], caracteres[i]];
  }

  return caracteres.join("");
}

// Reto: medidor de temple
function medirTemple(clave) {
  let puntos = 0;
  if (clave.length >= 12) puntos++;
  if (clave.length >= 20) puntos++;
  if (/[0-9]/.test(clave)) puntos++;
  if (/[!@#$%&*?]/.test(clave)) puntos++;

  if (puntos >= 3) return "legendaria";
  if (puntos >= 2) return "aceptable";
  return "debil";
}

const longitud = document.querySelector("#longitud");
const numeros = document.querySelector("#numeros");
const simbolos = document.querySelector("#simbolos");
const forjar = document.querySelector("#forjar");
const claveTexto = document.querySelector("#clave");
const temple = document.querySelector("#temple");
const aviso = document.querySelector("#aviso");
const historialLista = document.querySelector("#historial");

const NOMBRES_TEMPLE = { debil: "Débil", aceptable: "Aceptable", legendaria: "Legendaria 🗡️" };
let historial = [];

function pintarHistorial() {
  historialLista.replaceChildren();
  for (const clave of historial) {
    const item = document.createElement("li");
    item.textContent = clave;
    historialLista.append(item);
  }
}

function alForjar() {
  const largo = Number(longitud.value);

  if (!Number.isInteger(largo) || largo < 4 || largo > 32) {
    aviso.textContent = "La longitud tiene que ser un número entero entre 4 y 32.";
    claveTexto.textContent = "—";
    temple.textContent = "";
    return;
  }

  aviso.textContent = "";
  const clave = forjarClave(largo, numeros.checked, simbolos.checked);
  claveTexto.textContent = clave;

  const nivel = medirTemple(clave);
  temple.classList.remove("debil", "aceptable", "legendaria");
  temple.classList.add(nivel);
  temple.textContent = `Temple: ${NOMBRES_TEMPLE[nivel]}`;

  // Reto: historial de las 3 últimas
  historial = [clave, ...historial].slice(0, 3);
  pintarHistorial();
}

forjar.addEventListener("click", alForjar);
