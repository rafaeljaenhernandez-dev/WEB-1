// 1.4 El oráculo del event loop (ejecutar con: node event-loop.js)
//
// Mi predicción, escrita antes de ejecutar: A F C D B E
//
// Por qué:
// 1. Primero todo lo síncrono de la call stack: A y F.
// 2. Después se vacían TODAS las microtareas: C, y como el primer .then
//    encola el segundo, también D antes de pasar a otra cola.
// 3. Por último las macrotareas en su orden de llegada: B y E.

console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve()
  .then(() => console.log("C"))
  .then(() => console.log("D"));
setTimeout(() => console.log("E"), 0);
console.log("F");
