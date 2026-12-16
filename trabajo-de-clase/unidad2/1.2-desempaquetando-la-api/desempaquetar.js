// 1.2 Desempaquetando la API (ejecutar con: node desempaquetar.js)
const respuesta = {
  data: {
    usuario: {
      nombre: "Río",
      nivel: 12,
      stats: { victorias: 40, derrotas: 5 },
    },
    amigos: ["Vega", "Kai", "Nova"],
  },
};

// Una sola sentencia de desestructuración con patrones anidados
const {
  data: {
    usuario: {
      nombre,
      rango = "novato",
      stats: { victorias: wins },
    },
    amigos: [mejorAmigo, ...resto],
  },
} = respuesta;

console.log(
  `${nombre} · wins: ${wins} · rango: ${rango} · mejor amigo: ${mejorAmigo} · resto: ${JSON.stringify(resto)}`,
);
// Río · wins: 40 · rango: novato · mejor amigo: Vega · resto: ["Kai","Nova"]
