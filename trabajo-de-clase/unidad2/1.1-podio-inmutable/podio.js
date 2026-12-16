// 1.1 El podio inmutable (ejecutar con: node podio.js)
const puntuaciones = [880, 1250, 445, 990, 1250, 720];

// (a) Las tres mejores puntuaciones únicas, de mayor a menor
const podio = [...new Set(puntuaciones)].toSorted((a, b) => b - a).slice(0, 3);

// (b) La más baja sustituida por 500, sin tocar el original
const minimo = Math.min(...puntuaciones);
const corregidas = puntuaciones.with(puntuaciones.indexOf(minimo), 500);

console.log("podio →", podio); // [1250, 990, 880]
console.log("corregidas →", corregidas); // [880, 1250, 500, 990, 1250, 720]
console.log("original →", puntuaciones); // [880, 1250, 445, 990, 1250, 720]
