"use server";
import { revalidatePath } from "next/cache";
import { anadirComentario } from "@/lib/comentarios";

export interface EstadoComentario {
  ok: boolean;
  mensaje: string;
  campos?: { autor: string; texto: string };
  envio: number;
}

// La acción va ligada al artículo con bind: comentar.bind(null, id)
export async function comentar(articuloId: string, prev: EstadoComentario, formData: FormData): Promise<EstadoComentario> {
  const autor = (formData.get("autor") as string)?.trim() ?? "";
  const texto = (formData.get("texto") as string)?.trim() ?? "";
  const envio = prev.envio + 1;

  if (autor.length < 2) return { ok: false, mensaje: "Pon un nombre de al menos 2 letras.", campos: { autor, texto }, envio };
  if (texto.length < 5) return { ok: false, mensaje: "El comentario necesita al menos 5 caracteres.", campos: { autor, texto }, envio };
  if (texto.length > 500) return { ok: false, mensaje: "Máximo 500 caracteres.", campos: { autor, texto }, envio };

  await anadirComentario(articuloId, autor, texto);
  revalidatePath(`/gaceta/${articuloId}`); // solo la página de este artículo
  return { ok: true, mensaje: "Comentario publicado ✔", envio };
}
