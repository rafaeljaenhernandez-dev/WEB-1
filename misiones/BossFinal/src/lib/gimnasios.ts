// Catálogo de gimnasios del barrio (simulado). Son los de la tira de la M5.

export type Gimnasio = {
  slug: string;
  nombre: string;
  tipo: string;
  barrio: string;
  direccion: string;
  plazas: number;
  descripcion: string;
  // Aforo típico en % de cada hora, de 7:00 a 23:00 (17 valores).
  curva: number[];
  // Gym Tetuán tiene los tornos sin conexión: sirve para ver error.tsx y el 503 del API.
  tornoCaido?: boolean;
};

// Curva de un día entre semana (la de la M5) y cada gimnasio la deforma un poco.
const base = [18, 31, 26, 23, 21, 28, 42, 47, 30, 38, 57, 79, 94, 88, 64, 35, 12];
const deformar = (factor: number, desplazamiento = 0) =>
  base.map((valor) => Math.min(100, Math.max(0, Math.round(valor * factor + desplazamiento))));

export const gimnasios: Gimnasio[] = [
  {
    slug: "gimnasio-centro",
    nombre: "Gimnasio Centro",
    tipo: "Gimnasio de sala",
    barrio: "Centro",
    direccion: "Calle de Atocha, 21",
    plazas: 200,
    descripcion: "Sala de musculación grande y zona de cardio. Se llena a la salida del trabajo.",
    curva: base,
  },
  {
    slug: "box-lavapies",
    nombre: "Box Lavapiés",
    tipo: "Box de crossfit",
    barrio: "Lavapiés",
    direccion: "Calle del Ave María, 8",
    plazas: 40,
    descripcion: "Clases de una hora en grupo. A primera hora y a mediodía también hay gente.",
    curva: deformar(0.9, 12),
  },
  {
    slug: "fit-chamberi",
    nombre: "Fit Chamberí",
    tipo: "Gimnasio boutique",
    barrio: "Chamberí",
    direccion: "Calle de Fuencarral, 140",
    plazas: 80,
    descripcion: "Pequeño y con pocas máquinas: cuando se llena, se nota mucho.",
    curva: deformar(1.05, 4),
  },
  {
    slug: "club-arganzuela",
    nombre: "Club Arganzuela",
    tipo: "Club con piscina",
    barrio: "Arganzuela",
    direccion: "Paseo de la Chopera, 6",
    plazas: 300,
    descripcion: "Piscina, pistas y sala. Tan grande que casi nunca llega al rojo.",
    curva: deformar(0.75),
  },
  {
    slug: "gym-tetuan",
    nombre: "Gym Tetuán",
    tipo: "Gimnasio low cost",
    barrio: "Tetuán",
    direccion: "Calle de Bravo Murillo, 290",
    plazas: 150,
    descripcion: "Abierto hasta medianoche y barato. Ahora mismo sus tornos no responden.",
    curva: deformar(1.1),
    tornoCaido: true,
  },
  {
    slug: "sala-moncloa",
    nombre: "Sala Moncloa",
    tipo: "Gimnasio universitario",
    barrio: "Moncloa",
    direccion: "Calle de la Princesa, 80",
    plazas: 120,
    descripcion: "Al lado de la universidad: se llena entre clases y vacía en exámenes.",
    curva: deformar(0.95, -2),
  },
];

export function existeGimnasio(slug: string): boolean {
  return gimnasios.some((g) => g.slug === slug);
}
