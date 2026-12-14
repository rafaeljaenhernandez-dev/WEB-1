import { NextResponse } from "next/server";
import { esLuz } from "@/lib/aforo";
import { leerGimnasios } from "@/lib/almacen";

// GET /api/gimnasios         → 200 con el aforo de todos los gimnasios
// GET /api/gimnasios?luz=rojo → 200 solo con los que están en esa luz
// GET /api/gimnasios?luz=azul → 400: esa luz no existe
// Cualquier otro método (POST, DELETE…) → 405, lo responde Next.js solo.
export async function GET(request: Request) {
  const luz = new URL(request.url).searchParams.get("luz");

  if (luz !== null && !esLuz(luz)) {
    return NextResponse.json(
      { error: `«${luz}» no es una luz del semáforo. Usa verde, ambar o rojo.` },
      { status: 400 },
    );
  }

  const lista = await leerGimnasios();
  return NextResponse.json(luz ? lista.filter((g) => g.luz === luz) : lista);
}
