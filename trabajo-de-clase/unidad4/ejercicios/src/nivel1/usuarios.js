// 1.3 Un fetch a prueba de balas
export async function obtenerUsuario(id) {
  const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  // fetch NO rechaza la promesa con un 404: solo con fallos de red.
  // Sin esta comprobación, el 404 devuelve {} y el error aparece más tarde
  // y más confuso (el nombre sale undefined, o "Cannot read properties of undefined").
  if (!respuesta.ok) {
    throw new Error(`HTTP: ${respuesta.status}`);
  }
  return respuesta.json();
}
