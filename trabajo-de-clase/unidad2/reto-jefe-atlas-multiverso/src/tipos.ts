// Tipos de la Rick and Morty API (solo los campos que usa la app)
export type EstadoVital = "Alive" | "Dead" | "unknown";

export interface Personaje {
  readonly id: number;
  name: string;
  status: EstadoVital;
  species: string;
  image: string;
}

export interface RespuestaApi {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Personaje[];
}

// Lo que se guarda de cada favorito (sin pedirlo otra vez a la API)
export type Favorito = Pick<Personaje, "id" | "name" | "species" | "image">;

// Resultado de una búsqueda: o datos, o un error que la UI sabe pintar
export type Busqueda =
  | { ok: true; respuesta: RespuestaApi }
  | { ok: false; tipo: "vacio" | "red" | "servidor"; mensaje: string };
