// Servicios de TiendaLab: solo red, nada de React
const BASE = "https://dummyjson.com/products";

async function pedir(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return respuesta.json();
}

export async function obtenerProductos() {
  const datos = await pedir(`${BASE}?limit=20&select=title,price,thumbnail`);
  return datos.products;
}

export async function obtenerProducto(id) {
  return pedir(`${BASE}/${id}`);
}

export async function buscarProductos(texto) {
  const datos = await pedir(`${BASE}/search?q=${encodeURIComponent(texto)}&select=title,price`);
  return datos.products;
}
