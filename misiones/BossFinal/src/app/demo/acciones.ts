"use server";

// Server Action: se ejecuta en el servidor aunque la llame un formulario del
// navegador. Es una mutación interna de la app, así que no hace falta un
// Route Handler (el API de /api es para los tornos, que son "de fuera").
// Este fichero solo exporta la acción: todo lo que exporta es llamable desde fuera.

import { revalidatePath } from "next/cache";
import { leerFormulario, validarDemo, type EstadoDemo } from "@/lib/esquemaDemo";
import { guardarSolicitud } from "@/lib/solicitudes";

// Con useActionState la firma es (estado anterior, formData).
export async function pedirDemo(_anterior: EstadoDemo, formData: FormData): Promise<EstadoDemo> {
  const valores = leerFormulario(formData);
  // Se valida en el servidor: la validación del navegador se puede saltar.
  const resultado = validarDemo(valores);
  if (!resultado.ok) return resultado;

  await guardarSolicitud(valores.gimnasio.trim());
  // La página /demo enseña cuántos gimnasios lo han pedido: hay que regenerarla.
  revalidatePath("/demo");
  return resultado;
}
