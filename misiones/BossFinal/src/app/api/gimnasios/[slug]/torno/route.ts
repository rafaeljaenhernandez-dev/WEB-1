import { NextResponse } from "next/server";
import { esMovimiento } from "@/lib/aforo";
import { registrarPaso, type FalloTorno } from "@/lib/almacen";

type Contexto = { params: Promise<{ slug: string }> };

// Cada fallo del almacén con su código HTTP y un mensaje para la persona.
const fallos: Record<FalloTorno, { status: number; error: string }> = {
  "no-existe": { status: 404, error: "No existe ningún gimnasio con ese nombre." },
  "tornos-caidos": { status: 503, error: "Los tornos de este gimnasio no responden." },
  // 409 Conflict: la petición está bien hecha, pero choca con el estado actual.
  cerrado: { status: 409, error: "El gimnasio está cerrado: abre de 07:00 a 23:59." },
  lleno: { status: 409, error: "El gimnasio está lleno: el torno no deja entrar a nadie más." },
  vacio: { status: 409, error: "No hay nadie dentro: no puede salir nadie." },
};

// POST /api/gimnasios/box-lavapies/torno  con  { "movimiento": "entrada" | "salida" }
// Es lo que mandaría el torno del gimnasio cada vez que alguien pasa.
//   201 Created: se ha registrado el paso; devuelve el paso y el aforo nuevo
//   400 si el cuerpo no es JSON o el movimiento no es "entrada" ni "salida"
//   404, 409 o 503 según la tabla de arriba
export async function POST(request: Request, { params }: Contexto) {
  const { slug } = await params;

  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: "El cuerpo de la petición tiene que ser JSON." }, { status: 400 });
  }

  const movimiento = (cuerpo as { movimiento?: unknown } | null)?.movimiento;
  if (!esMovimiento(movimiento)) {
    return NextResponse.json(
      { error: "Falta el movimiento: tiene que ser \"entrada\" o \"salida\"." },
      { status: 400 },
    );
  }

  const resultado = await registrarPaso(slug, movimiento);
  if (!resultado.ok) {
    const { status, error } = fallos[resultado.fallo];
    return NextResponse.json({ error }, { status });
  }

  return NextResponse.json({ paso: resultado.paso, estado: resultado.estado }, { status: 201 });
}
