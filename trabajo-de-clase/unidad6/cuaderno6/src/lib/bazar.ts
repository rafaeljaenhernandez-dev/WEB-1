// Capa de datos del bazar: fetch tipado en el servidor contra dummyjson
export interface Producto {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  discountPercentage: number;
}

const BASE = "https://dummyjson.com/products";

// Catálogo: cambia poco, así que ISR. Se sirve de caché y se regenera como
// mucho una vez por hora (y en segundo plano, sin hacer esperar a nadie).
export async function getProductos(q = ""): Promise<Producto[]> {
  const url = q ? `${BASE}/search?q=${encodeURIComponent(q)}` : `${BASE}?limit=12`;
  const res = await fetch(url, { next: { revalidate: 3600 } }); // ISR: 1 h
  if (!res.ok) throw new Error("El bazar no responde");
  return (await res.json()).products;
}

// Ficha: null si no existe (la página decide notFound()); cualquier otro fallo lanza
export async function getProducto(id: string): Promise<Producto | null> {
  const res = await fetch(`${BASE}/${encodeURIComponent(id)}`, { next: { revalidate: 3600 } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("El bazar no responde");
  return res.json();
}

// Oferta del día: el precio cambia a menudo, así que revalidate: 10.
// Con logging.fetches en next.config.ts se ve en la terminal (cache hit) dentro
// de esos 10 s y (cache skip / miss) después.
export async function getOfertaDelDia(): Promise<Producto> {
  await new Promise((r) => setTimeout(r, 1500)); // simula un servicio lento
  const res = await fetch(`${BASE}/1`, { next: { revalidate: 10 } });
  if (!res.ok) throw new Error("La oferta no responde");
  return res.json();
}
