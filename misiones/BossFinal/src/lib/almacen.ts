// La "base de datos" de AforoYa: cuánta gente hay dentro de cada gimnasio.
// Como en los ejercicios de la U6, vive en la memoria del servidor: se pierde
// al reiniciar y en Vercel cada instancia tendría la suya. En producción sería
// una base de datos; para la app basta con que las funciones sean async, como
// lo serían con una BD de verdad.
//
// Solo lo importan Server Components y Route Handlers: nunca llega al navegador.

import {
  aforoEsperado,
  aplicarMovimiento,
  estaAbierto,
  horaEnMadrid,
  luzDe,
  porcentaje,
  proximaHoraTranquila,
  type Luz,
  type Movimiento,
} from "./aforo";
import { gimnasios, type Gimnasio } from "./gimnasios";

// Lo que viaja a los componentes y a la API: solo datos serializables
// (texto, números, null), porque cruza la frontera servidor-cliente.
export type EstadoAforo = {
  slug: string;
  nombre: string;
  tipo: string;
  barrio: string;
  plazas: number;
  estado: "abierto" | "cerrado" | "sin-datos";
  dentro: number | null;
  porcentaje: number | null;
  luz: Luz | null;
  actualizado: string;
};

export type PasoPorTorno = { id: string; movimiento: Movimiento; fecha: string };

export type FichaGimnasio = EstadoAforo & {
  direccion: string;
  descripcion: string;
  curva: number[];
  horaActual: number;
  proximaTranquila: number | null;
  ultimosPasos: PasoPorTorno[];
};

export type FalloTorno = "no-existe" | "tornos-caidos" | "cerrado" | "lleno" | "vacio";

export class TornosCaidosError extends Error {
  constructor(nombre: string) {
    super(`Los tornos de ${nombre} no responden`);
    this.name = "TornosCaidosError";
  }
}

// Next.js empaqueta por separado las páginas y los Route Handlers, y cada
// paquete puede cargar su propia copia de este módulo (y en desarrollo se
// recarga al guardar). Si los Map fueran variables del módulo, la API y la
// página podrían ver cuentas distintas. globalThis es uno solo por proceso.
const memoria = globalThis as typeof globalThis & {
  aforoYa?: { dentro: Map<string, number>; pasos: Map<string, PasoPorTorno[]> };
};
memoria.aforoYa ??= { dentro: new Map(), pasos: new Map() };
const dentroPorGimnasio = memoria.aforoYa.dentro;
const pasosPorGimnasio = memoria.aforoYa.pasos;

// Lo que tardaría una consulta a una BD real: deja ver loading.tsx. En los tests, 0.
const RETARDO_MS = process.env.NODE_ENV === "test" ? 0 : 300;
const esperar = () => new Promise((resolver) => setTimeout(resolver, RETARDO_MS));

// Personas dentro ahora. La primera vez que se pregunta en horario de
// apertura se arranca con el aforo típico de esa hora; cerrado, 0.
function dentroAhora(gimnasio: Gimnasio, hora: number): number {
  if (!estaAbierto(hora)) {
    dentroPorGimnasio.delete(gimnasio.slug);
    return 0;
  }
  let dentro = dentroPorGimnasio.get(gimnasio.slug);
  if (dentro === undefined) {
    dentro = Math.round(((aforoEsperado(gimnasio.curva, hora) ?? 0) / 100) * gimnasio.plazas);
    dentroPorGimnasio.set(gimnasio.slug, dentro);
  }
  return dentro;
}

function estadoDe(gimnasio: Gimnasio, hora: number): EstadoAforo {
  const comun = {
    slug: gimnasio.slug,
    nombre: gimnasio.nombre,
    tipo: gimnasio.tipo,
    barrio: gimnasio.barrio,
    plazas: gimnasio.plazas,
    actualizado: new Date().toISOString(),
  };
  if (gimnasio.tornoCaido) {
    return { ...comun, estado: "sin-datos", dentro: null, porcentaje: null, luz: null };
  }
  if (!estaAbierto(hora)) {
    return { ...comun, estado: "cerrado", dentro: 0, porcentaje: 0, luz: null };
  }
  const dentro = dentroAhora(gimnasio, hora);
  const pct = porcentaje(dentro, gimnasio.plazas);
  return { ...comun, estado: "abierto", dentro, porcentaje: pct, luz: luzDe(pct) };
}

export async function leerGimnasios(hora = horaEnMadrid()): Promise<EstadoAforo[]> {
  await esperar();
  return gimnasios.map((gimnasio) => estadoDe(gimnasio, hora));
}

// null si no existe (la página llama a notFound y la API responde 404).
// Lanza TornosCaidosError si el gimnasio existe pero no hay datos (error.tsx y 503).
export async function leerGimnasio(slug: string, hora = horaEnMadrid()): Promise<FichaGimnasio | null> {
  await esperar();
  const gimnasio = gimnasios.find((g) => g.slug === slug);
  if (!gimnasio) return null;
  if (gimnasio.tornoCaido) throw new TornosCaidosError(gimnasio.nombre);

  return {
    ...estadoDe(gimnasio, hora),
    direccion: gimnasio.direccion,
    descripcion: gimnasio.descripcion,
    curva: gimnasio.curva,
    horaActual: hora,
    proximaTranquila: proximaHoraTranquila(gimnasio.curva, hora),
    ultimosPasos: pasosPorGimnasio.get(slug) ?? [],
  };
}

export async function registrarPaso(
  slug: string,
  movimiento: Movimiento,
  hora = horaEnMadrid(),
): Promise<{ ok: true; paso: PasoPorTorno; estado: EstadoAforo } | { ok: false; fallo: FalloTorno }> {
  const gimnasio = gimnasios.find((g) => g.slug === slug);
  if (!gimnasio) return { ok: false, fallo: "no-existe" };
  if (gimnasio.tornoCaido) return { ok: false, fallo: "tornos-caidos" };
  if (!estaAbierto(hora)) return { ok: false, fallo: "cerrado" };

  const resultado = aplicarMovimiento(dentroAhora(gimnasio, hora), gimnasio.plazas, movimiento);
  if (!resultado.ok) return { ok: false, fallo: resultado.motivo };

  dentroPorGimnasio.set(slug, resultado.dentro);
  const paso: PasoPorTorno = { id: crypto.randomUUID(), movimiento, fecha: new Date().toISOString() };
  // Se guardan los 5 últimos, el más reciente primero.
  pasosPorGimnasio.set(slug, [paso, ...(pasosPorGimnasio.get(slug) ?? [])].slice(0, 5));

  return { ok: true, paso, estado: estadoDe(gimnasio, hora) };
}

// Solo para los tests: cada test empieza con la memoria vacía.
export function vaciarAlmacen() {
  dentroPorGimnasio.clear();
  pasosPorGimnasio.clear();
}
