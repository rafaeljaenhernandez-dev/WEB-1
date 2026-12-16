"use server";
import { revalidatePath } from "next/cache";
import { anadirVisita, MAX_MENSAJE } from "@/lib/visitas";
import type { Estado } from "./estado";

// La firma es (estado anterior, formData): así la quiere useActionState
export async function firmar(prev: Estado, formData: FormData): Promise<Estado> {
  const autor = (formData.get("autor") as string)?.trim() ?? "";
  const mensaje = (formData.get("mensaje") as string)?.trim() ?? "";
  const campos = { autor, mensaje };
  const envio = prev.envio + 1;

  // Validación en el servidor: el cliente se puede saltar cualquier cosa
  if (!autor || !mensaje) return { ok: false, mensaje: "Campos obligatorios.", campos, envio };
  if (mensaje.length > MAX_MENSAJE) return { ok: false, mensaje: `Máximo ${MAX_MENSAJE} caracteres.`, campos, envio };

  await new Promise((r) => setTimeout(r, 800)); // para ver «Firmando…»
  await anadirVisita(autor, mensaje);
  revalidatePath("/visitas"); // la lista se vuelve a pintar con la firma nueva
  return { ok: true, mensaje: "¡Firma registrada! 🖊️", envio };
}
