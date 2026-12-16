import { revalidatePath } from "next/cache";
import { anadirVisita, getVisitas, MAX_MENSAJE } from "@/lib/visitas";

// Puerta clásica: el mismo libro como API JSON
//   curl http://localhost:3000/api/visitas
//   curl -X POST http://localhost:3000/api/visitas -H "Content-Type: application/json" -d '{"autor":"Curl","mensaje":"Hola desde la terminal"}'

export async function GET() {
  return Response.json(await getVisitas());
}

export async function POST(request: Request) {
  let datos: { autor?: unknown; mensaje?: unknown };
  try {
    datos = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo tiene que ser JSON." }, { status: 400 });
  }
  const autor = typeof datos.autor === "string" ? datos.autor.trim() : "";
  const mensaje = typeof datos.mensaje === "string" ? datos.mensaje.trim() : "";
  if (!autor || !mensaje) return Response.json({ error: "Campos obligatorios: autor y mensaje." }, { status: 400 });
  if (mensaje.length > MAX_MENSAJE) return Response.json({ error: `Máximo ${MAX_MENSAJE} caracteres.` }, { status: 400 });

  const visita = await anadirVisita(autor, mensaje);
  revalidatePath("/visitas");
  return Response.json(visita, { status: 201 });
}
