// Lógica del semáforo: funciones puras, sin React ni Next.js.
// Las usan el servidor (páginas y API) y el cliente (panel en vivo), y son
// las primeras que prueban los tests.

export type Luz = "verde" | "ambar" | "rojo";
export type Movimiento = "entrada" | "salida";

// Los gimnasios abren de 7:00 a 23:59: la curva tiene un valor por hora, de 7 a 23.
export const HORA_APERTURA = 7;
export const HORA_CIERRE = 23;

export const luces: Record<Luz, { nombre: string; consejo: string }> = {
  verde: { nombre: "Verde", consejo: "Entra, hay sitio." },
  ambar: { nombre: "Ámbar", consejo: "Se va llenando." },
  rojo: { nombre: "Rojo", consejo: "Mejor luego." },
};

// Porcentaje de aforo redondeado, entre 0 y 100.
export function porcentaje(dentro: number, plazas: number): number {
  if (!Number.isFinite(plazas) || plazas <= 0) {
    throw new RangeError("Las plazas tienen que ser un número mayor que 0");
  }
  const valor = Math.round((dentro / plazas) * 100);
  return Math.min(100, Math.max(0, valor));
}

// Los mismos umbrales que la landing de la M5: 80 o más rojo, 50 o más ámbar.
export function luzDe(porcentajeAforo: number): Luz {
  if (porcentajeAforo >= 80) return "rojo";
  if (porcentajeAforo >= 50) return "ambar";
  return "verde";
}

export function estaAbierto(hora: number): boolean {
  return Number.isInteger(hora) && hora >= HORA_APERTURA && hora <= HORA_CIERRE;
}

// Aforo típico (en %) a esa hora según la curva del gimnasio; null si está cerrado.
export function aforoEsperado(curva: number[], hora: number): number | null {
  if (!estaAbierto(hora)) return null;
  return curva[hora - HORA_APERTURA] ?? null;
}

// La primera hora en verde después de la hora dada, o null si hoy ya no hay.
export function proximaHoraTranquila(curva: number[], hora: number): number | null {
  for (let h = Math.max(hora + 1, HORA_APERTURA); h <= HORA_CIERRE; h++) {
    const esperado = aforoEsperado(curva, h);
    if (esperado !== null && luzDe(esperado) === "verde") return h;
  }
  return null;
}

export const formatoHora = (hora: number) => `${String(hora).padStart(2, "0")}:00`;

// La hora (0-23) en Madrid, que es donde están los gimnasios, aunque el
// servidor esté en otro huso (Vercel corre en UTC).
export function horaEnMadrid(fecha: Date = new Date()): number {
  const texto = new Intl.DateTimeFormat("es-ES", {
    hour: "numeric",
    hourCycle: "h23",
    timeZone: "Europe/Madrid",
  }).format(fecha);
  return Number(texto);
}

// Un paso por el torno. No se puede entrar si está lleno ni salir si no hay nadie.
export function aplicarMovimiento(
  dentro: number,
  plazas: number,
  movimiento: Movimiento,
): { ok: true; dentro: number } | { ok: false; motivo: "lleno" | "vacio" } {
  if (movimiento === "entrada") {
    if (dentro >= plazas) return { ok: false, motivo: "lleno" };
    return { ok: true, dentro: dentro + 1 };
  }
  if (dentro <= 0) return { ok: false, motivo: "vacio" };
  return { ok: true, dentro: dentro - 1 };
}

export function esMovimiento(valor: unknown): valor is Movimiento {
  return valor === "entrada" || valor === "salida";
}

export function esLuz(valor: unknown): valor is Luz {
  return valor === "verde" || valor === "ambar" || valor === "rojo";
}
