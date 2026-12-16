// Ejercicio 4 · El espía
// Ejecuta fn y, si lanza, lo vuelve a intentar hasta `veces` intentos en total.
// Devuelve el primer resultado bueno; si se agotan, re-lanza el último error.
export async function reintentar(fn, veces) {
  let ultimoError;
  for (let intento = 1; intento <= veces; intento++) {
    try {
      return await fn();
    } catch (error) {
      ultimoError = error;
    }
  }
  throw ultimoError;
}
