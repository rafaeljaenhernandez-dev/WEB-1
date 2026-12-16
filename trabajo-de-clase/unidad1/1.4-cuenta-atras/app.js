// 1.4 Cuenta atrás de lanzamiento
const lineas = [];

for (let n = 10; n >= 0; n--) {
  if (n === 0) {
    lineas.push("🚀 ¡Despegue!");
    break;
  }

  let linea = `${n}...`;
  if (n % 2 === 0) {
    linea += " (comprobando sistemas)";
  }
  if (n <= 3) {
    linea += " ¡Abróchense!";
  }
  lineas.push(linea);
}

for (const linea of lineas) {
  console.log(linea);
}

document.querySelector("#salida").textContent = lineas.join("\n");
