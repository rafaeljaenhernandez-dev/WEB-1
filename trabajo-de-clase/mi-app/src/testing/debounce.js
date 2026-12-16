// Ejercicio 5 · Contra el reloj
// Devuelve una función que espera `ms` de calma antes de llamar a fn con los últimos argumentos
export function debounce(fn, ms) {
  let temporizador;
  return (...args) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => fn(...args), ms);
  };
}
