// Datos simulados de AforoYa (sin React). La página dice que lo son.

// Curva de un día entre semana en un gimnasio de 200 plazas:
// porcentaje de aforo a cada hora, de 7:00 a 23:00.
export const curvaDelDia = [
  { hora: 7, aforo: 18 },
  { hora: 8, aforo: 31 },
  { hora: 9, aforo: 26 },
  { hora: 10, aforo: 23 },
  { hora: 11, aforo: 21 },
  { hora: 12, aforo: 28 },
  { hora: 13, aforo: 42 },
  { hora: 14, aforo: 47 },
  { hora: 15, aforo: 30 },
  { hora: 16, aforo: 38 },
  { hora: 17, aforo: 57 },
  { hora: 18, aforo: 79 },
  { hora: 19, aforo: 94 },
  { hora: 20, aforo: 88 },
  { hora: 21, aforo: 64 },
  { hora: 22, aforo: 35 },
  { hora: 23, aforo: 12 },
];

export const PLAZAS = 200;

// Las tres luces del semáforo: umbrales, texto y clases.
// Las clases van escritas enteras a propósito: Tailwind solo genera las
// clases que encuentra literalmente en el código (`bg-${color}` no saldría).
export const luces = {
  verde: {
    nombre: "Verde",
    rango: "menos del 50 %",
    consejo: "Entra, hay sitio.",
    lampara: "bg-verde",
    texto: "text-verde-oscuro dark:text-verde",
    brillo: "text-verde",
  },
  ambar: {
    nombre: "Ámbar",
    rango: "del 50 al 79 %",
    consejo: "Se va llenando.",
    lampara: "bg-ambar",
    texto: "text-ambar-oscuro dark:text-ambar",
    brillo: "text-ambar",
  },
  rojo: {
    nombre: "Rojo",
    rango: "80 % o más",
    consejo: "Mejor luego.",
    lampara: "bg-rojo",
    texto: "text-rojo-oscuro dark:text-rojo",
    brillo: "text-rojo",
  },
};

export function luzDe(aforo) {
  if (aforo >= 80) return "rojo";
  if (aforo >= 50) return "ambar";
  return "verde";
}

export function aforoA(hora) {
  return curvaDelDia.find((punto) => punto.hora === hora).aforo;
}

export const formatoHora = (hora) => `${String(hora).padStart(2, "0")}:00`;

// La hora tranquila más cercana después de la hora dada.
export function proximaHoraTranquila(hora) {
  const siguiente = curvaDelDia.find((p) => p.hora > hora && luzDe(p.aforo) === "verde");
  return siguiente ? formatoHora(siguiente.hora) : "mañana a las 07:00";
}

// Encuesta del Sprint 1 de PRO3 a 20 personas que entrenan (octubre de 2026).
export const encuesta = [
  { cifra: 85, frase: "se ha encontrado el gimnasio lleno en el último mes." },
  { cifra: 80, frase: "ha tenido que esperar por una máquina." },
  { cifra: 65, frase: "entrena entre las 18:00 y las 21:00. Todos a la vez." },
];

// El barrio de ejemplo de la tira que va debajo de la portada.
export const barrio = [
  { nombre: "Gimnasio Centro", aforo: 23 },
  { nombre: "Box Lavapiés", aforo: 61 },
  { nombre: "Fit Chamberí", aforo: 84 },
  { nombre: "Club Arganzuela", aforo: 37 },
  { nombre: "Gym Tetuán", aforo: 92 },
  { nombre: "Sala Moncloa", aforo: 44 },
];
