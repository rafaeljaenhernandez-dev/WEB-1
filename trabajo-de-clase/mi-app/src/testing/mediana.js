// Ejercicio 2 · Cazadora de límites (implementada después de los tests)
export function mediana(numeros) {
  if (!Array.isArray(numeros)) throw new TypeError("mediana necesita un array de números");
  if (numeros.length === 0) throw new Error("La lista está vacía: no tiene mediana");

  // toSorted no muta y el comparador numérico evita el orden de texto ("10" < "9")
  const ordenados = numeros.toSorted((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);
  return ordenados.length % 2 === 1 ? ordenados[mitad] : (ordenados[mitad - 1] + ordenados[mitad]) / 2;
}
