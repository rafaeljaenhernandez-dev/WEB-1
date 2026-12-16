// Comentarios en memoria: un Map por artículo, guardado en globalThis.
// ⚠️ En Vercel (serverless) cada petición puede caer en una instancia distinta,
// así que los comentarios pueden desaparecer: limitación conocida (ver README).
export interface Comentario {
  id: number;
  autor: string;
  texto: string;
  fecha: string;
}

const almacen = globalThis as unknown as { comentariosGaceta?: Map<string, Comentario[]> };
almacen.comentariosGaceta ??= new Map();
const comentarios = almacen.comentariosGaceta;

export async function getComentarios(articuloId: string): Promise<Comentario[]> {
  return comentarios.get(articuloId) ?? [];
}

export async function anadirComentario(articuloId: string, autor: string, texto: string): Promise<void> {
  const nuevo: Comentario = { id: Date.now(), autor, texto, fecha: new Date().toISOString() };
  comentarios.set(articuloId, [...(comentarios.get(articuloId) ?? []), nuevo]);
}
