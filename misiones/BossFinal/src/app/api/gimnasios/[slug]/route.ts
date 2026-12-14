import { NextResponse } from "next/server";
import { leerGimnasio, TornosCaidosError } from "@/lib/almacen";

type Contexto = { params: Promise<{ slug: string }> };

// GET /api/gimnasios/box-lavapies → 200 con la ficha y el aforo de ahora
// Lo consulta el panel en vivo de la ficha cada pocos segundos.
//   404 si el gimnasio no existe
//   503 si existe pero sus tornos no responden (el fallo es temporal y es
//       del servicio, no de la petición: por eso no es un 4xx)
export async function GET(_request: Request, { params }: Contexto) {
  const { slug } = await params;

  try {
    const ficha = await leerGimnasio(slug);
    if (!ficha) {
      return NextResponse.json({ error: "No existe ningún gimnasio con ese nombre." }, { status: 404 });
    }
    return NextResponse.json(ficha);
  } catch (error) {
    if (error instanceof TornosCaidosError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    throw error; // cualquier otro fallo es un 500 de verdad
  }
}
