// 1.3 Recuento electoral con Map y Set (ejecutar con: node escrutinio.js)
const votos = ["Ana", "Luis", "Ana", "Sara", "Luis", "Ana", "Sara", "Ana"];

function escrutinio(votos) {
  const candidatos = [...new Set(votos)];

  const recuento = new Map();
  for (const nombre of votos) {
    recuento.set(nombre, (recuento.get(nombre) ?? 0) + 1);
  }

  // Ganadora: la entrada con más votos (con empate se queda la primera)
  let ganadora = null;
  let maximo = 0;
  for (const [nombre, total] of recuento) {
    if (total > maximo) {
      maximo = total;
      ganadora = nombre;
    }
  }

  return { candidatos, recuento, ganadora };
}

const { candidatos, recuento, ganadora } = escrutinio(votos);
console.log("candidatos →", candidatos); // ["Ana", "Luis", "Sara"]
console.log("recuento →", recuento); // Map(3) { "Ana" => 4, "Luis" => 2, "Sara" => 2 }
console.log("ganadora →", ganadora); // "Ana"
