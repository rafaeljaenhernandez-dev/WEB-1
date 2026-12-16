// Ejercicio 1 · Primera suite
// Bisiesto: divisible por 4, salvo los divisibles por 100 que no lo son por 400
export function esBisiesto(anio) {
  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}
