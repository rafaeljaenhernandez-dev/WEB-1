import type { Busqueda, RespuestaApi } from "./tipos.ts";

const BASE = "https://rickandmortyapi.com/api/character/";
const ESPERA_MAXIMA = 6000; // ms

export class ClienteApi {
  // Caché en memoria: clave = URL completa
  private readonly cache = new Map<string, RespuestaApi>();
  peticiones = 0;

  construirUrl(texto: string, pagina: number): string {
    const parametros = new URLSearchParams({ name: texto.trim(), page: String(pagina) });
    return `${BASE}?${parametros}`;
  }

  async buscar(texto: string, pagina = 1): Promise<Busqueda> {
    const url = this.construirUrl(texto, pagina);
    const guardada = this.cache.get(url);
    if (guardada) return { ok: true, respuesta: guardada };

    // Timeout con AbortController para que nada se quede colgado
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), ESPERA_MAXIMA);

    try {
      this.peticiones++;
      const respuesta = await fetch(url, { signal: control.signal });
      if (respuesta.status === 404) {
        return { ok: false, tipo: "vacio", mensaje: `Ningún personaje del multiverso se llama «${texto}».` };
      }
      if (!respuesta.ok) {
        return { ok: false, tipo: "servidor", mensaje: `La API respondió ${respuesta.status}. Prueba en un rato.` };
      }
      const datos = (await respuesta.json()) as RespuestaApi;
      this.cache.set(url, datos);
      return { ok: true, respuesta: datos };
    } catch {
      return { ok: false, tipo: "red", mensaje: "No hay conexión con la API (o ha tardado demasiado)." };
    } finally {
      clearTimeout(temporizador);
    }
  }
}
