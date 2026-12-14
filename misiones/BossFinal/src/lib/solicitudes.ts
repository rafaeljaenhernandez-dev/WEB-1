// Las solicitudes de demo, en memoria como el aforo (en producción, una BD).
// Va aparte de acciones.ts a propósito: todo lo que exporta un fichero con
// 'use server' se puede llamar desde el navegador, y contar o guardar
// solicitudes no debe ser una acción pública.

const memoria = globalThis as typeof globalThis & { solicitudesDemo?: string[] };
memoria.solicitudesDemo ??= [];
const solicitudes = memoria.solicitudesDemo;

export async function contarSolicitudes(): Promise<number> {
  return solicitudes.length;
}

export async function guardarSolicitud(gimnasio: string): Promise<void> {
  solicitudes.push(gimnasio);
}
