// Almacén en memoria del libro de visitas. Vive en globalThis para que el
// Route Handler y la página (que Next puede cargar como módulos distintos)
// compartan el mismo array. Se vacía al reiniciar npm run dev: es lo esperado.
export interface Visita {
  id: number;
  autor: string;
  mensaje: string;
  fecha: string; // ISO
}

const almacen = globalThis as unknown as { visitas?: Visita[] };
almacen.visitas ??= [
  { id: 1, autor: "Ada", mensaje: "¡Primera en firmar! Qué bonita base.", fecha: new Date("2026-12-01T10:00:00Z").toISOString() },
];

export async function getVisitas(): Promise<Visita[]> {
  return almacen.visitas!.toSorted((a, b) => b.fecha.localeCompare(a.fecha));
}

export async function anadirVisita(autor: string, mensaje: string): Promise<Visita> {
  const visita: Visita = { id: Date.now(), autor, mensaje, fecha: new Date().toISOString() };
  almacen.visitas!.push(visita);
  return visita;
}

export const MAX_MENSAJE = 200;
