// Servicios del muro Ágora: fetch + Zod. Si el servidor manda datos raros, fallamos pronto
import { z } from "zod";

const BASE = "https://jsonplaceholder.typicode.com/posts";

export const esquemaMensaje = z.object({
  id: z.number(), // sabotaje: cámbialo a z.string() y la query pasa a isError
  userId: z.number(),
  title: z.string(),
  body: z.string(),
});
export const esquemaMuro = z.array(esquemaMensaje);

// Esquema del formulario (lo reutiliza RHF con zodResolver)
export const esquemaNuevoMensaje = z.object({
  title: z.string().trim().min(5, "El título necesita al menos 5 caracteres"),
  body: z.string().trim().min(10, "El mensaje necesita al menos 10 caracteres"),
});

async function pedir(url, opciones) {
  const respuesta = await fetch(url, opciones);
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return respuesta.json();
}

export async function obtenerMuro() {
  const datos = await pedir(`${BASE}?_limit=10`);
  return esquemaMuro.parse(datos); // si no cuadra, lanza y la query va a isError
}

export async function publicarMensaje(nuevo) {
  const datos = await pedir(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...nuevo, userId: 1 }),
  });
  return esquemaMensaje.parse(datos); // jsonplaceholder responde con id: 101
}

export async function borrarMensaje(id) {
  await pedir(`${BASE}/${id}`, { method: "DELETE" });
  return id;
}
