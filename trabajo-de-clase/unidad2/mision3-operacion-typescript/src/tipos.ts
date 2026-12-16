// La forma de los datos de Aurora FM
export interface Cancion {
  readonly id: number;
  titulo: string;
  artista: string;
  genero: string;
  duracion: number; // segundos
  favorita: boolean;
}

// Solo se puede ordenar por estos campos
export type CampoOrden = "titulo" | "artista" | "genero" | "duracion";

// Reto: resultado que obliga a mirar si salió bien antes de usar el valor
export type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string };
