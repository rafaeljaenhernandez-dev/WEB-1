// Datos de La Gaceta: artículos de jsonplaceholder, tipados y en el servidor
export interface Articulo {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface Autor {
  id: number;
  name: string;
  company: { name: string };
}

const API = "https://jsonplaceholder.typicode.com";

// revalidate: 60 (ISR). La portada se sirve desde caché y, como mucho una vez por
// minuto, Next la regenera en segundo plano. Una revista no cambia cada segundo,
// así que nadie espera a la API y aun así las novedades salen en un minuto.
export async function getArticulos(): Promise<Articulo[]> {
  const res = await fetch(`${API}/posts?_limit=10`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("La redacción no responde");
  return res.json();
}

// null si la API da 404: la página decide notFound()
export async function getArticulo(id: string): Promise<Articulo | null> {
  const res = await fetch(`${API}/posts/${encodeURIComponent(id)}`, { next: { revalidate: 60 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("La redacción no responde");
  return res.json();
}

// Bloque secundario de la ficha: se pide aparte y llega en streaming
export async function getAutor(userId: number): Promise<Autor> {
  await new Promise((r) => setTimeout(r, 1000)); // simula un servicio más lento
  const res = await fetch(`${API}/users/${userId}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error("No se encontró al autor");
  return res.json();
}

// Las secciones de la revista se reparten por id: así cada artículo tiene la suya
const SECCIONES = ["Espacio", "Videojuegos", "Ciencia", "Música", "Tecnología"];
export function seccionDe(articulo: Pick<Articulo, "id">): string {
  return SECCIONES[articulo.id % SECCIONES.length];
}

export function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
