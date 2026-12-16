// 1.1 El detector de sorpresas
// Primero escribí la predicción de cada expresión (en comentario y en el array)
// y después la comprobé en la consola.

// "10" + 5       → predije "105"   → correcto: + con un string concatena
// "10" - 5       → predije 5       → correcto: - solo es numérico, convierte "10" a número
// 10 == "10"     → predije true    → correcto: == convierte el string antes de comparar
// 10 === "10"    → predije false   → correcto: === no convierte, number ≠ string
// true + true    → predije 2       → correcto: true se convierte en 1
// "" == false    → predije true    → correcto: los dos se convierten a 0
// "" === false   → predije false   → correcto: tipos distintos
// null ?? "vacío"→ predije "vacío" → correcto: ?? salta con null o undefined
// 0 || "cero"    → predije "cero"  → correcto: 0 es falsy y || busca el primer truthy
// 0 ?? "cero"    → predije "cero"  → FALLÉ: es 0, porque ?? solo salta con null/undefined

const pruebas = [
  { texto: '"10" + 5', prediccion: '"105"', calcular: () => "10" + 5, motivo: "+ con un string concatena" },
  { texto: '"10" - 5', prediccion: "5", calcular: () => "10" - 5, motivo: "- es solo numérico: convierte el string" },
  { texto: '10 == "10"', prediccion: "true", calcular: () => 10 == "10", motivo: "== convierte antes de comparar" },
  { texto: '10 === "10"', prediccion: "false", calcular: () => 10 === "10", motivo: "=== compara también el tipo" },
  { texto: "true + true", prediccion: "2", calcular: () => true + true, motivo: "true se convierte en 1" },
  { texto: '"" == false', prediccion: "true", calcular: () => "" == false, motivo: "los dos acaban siendo 0" },
  { texto: '"" === false', prediccion: "false", calcular: () => "" === false, motivo: "string y boolean: tipos distintos" },
  { texto: 'null ?? "vacío"', prediccion: '"vacío"', calcular: () => null ?? "vacío", motivo: "?? usa el valor por defecto con null" },
  { texto: '0 || "cero"', prediccion: '"cero"', calcular: () => 0 || "cero", motivo: "0 es falsy y || devuelve el primer truthy" },
  { texto: '0 ?? "cero"', prediccion: '"cero"', calcular: () => 0 ?? "cero", motivo: "?? solo salta con null o undefined: 0 se queda" },
];

const tabla = document.querySelector("#tabla");
const resumen = document.querySelector("#resumen");

// Muestra un valor como lo escribiría en la consola: los strings entre comillas
function formatear(valor) {
  return typeof valor === "string" ? `"${valor}"` : String(valor);
}

let aciertos = 0;

for (const prueba of pruebas) {
  const real = formatear(prueba.calcular());
  const acierto = real === prueba.prediccion;
  if (acierto) aciertos++;

  console.log(`${prueba.texto} → predije ${prueba.prediccion} → real ${real}`);

  const fila = document.createElement("tr");
  fila.className = acierto ? "ok" : "fallo";
  for (const dato of [prueba.texto, prueba.prediccion, real, prueba.motivo]) {
    const celda = document.createElement("td");
    celda.textContent = dato;
    fila.append(celda);
  }
  tabla.append(fila);
}

resumen.textContent = `Aciertos: ${aciertos} de ${pruebas.length}.`;
