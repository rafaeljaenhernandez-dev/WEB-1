// 1.3 El precio justo
function precioFinal(precio, descuento) {
  if (precio < 0) {
    return "Precio no válido";
  }
  // Con || un descuento de 0 se cambiaría por 0 igualmente, pero la idea es
  // que ?? solo sustituye null y undefined: el 0 se respeta tal cual.
  const porcentaje = descuento ?? 0;
  return precio - (precio * porcentaje) / 100;
}

const casos = [
  { llamada: "precioFinal(100, 25)", esperado: 75, obtenido: precioFinal(100, 25) },
  { llamada: "precioFinal(100, 0)", esperado: 100, obtenido: precioFinal(100, 0) },
  { llamada: "precioFinal(100)", esperado: 100, obtenido: precioFinal(100) },
  { llamada: "precioFinal(100, null)", esperado: 100, obtenido: precioFinal(100, null) },
  { llamada: "precioFinal(-5, 10)", esperado: "Precio no válido", obtenido: precioFinal(-5, 10) },
];

const tabla = document.querySelector("#tabla");

for (const caso of casos) {
  console.log(caso.llamada, "→", caso.obtenido);
  const fila = document.createElement("tr");
  fila.className = caso.obtenido === caso.esperado ? "ok" : "fallo";
  for (const dato of [caso.llamada, caso.esperado, caso.obtenido]) {
    const celda = document.createElement("td");
    celda.textContent = dato;
    fila.append(celda);
  }
  tabla.append(fila);
}
