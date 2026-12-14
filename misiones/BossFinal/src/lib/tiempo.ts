// El tiempo en Madrid, de Open-Meteo (API pública, sin clave). Se pide desde
// el servidor y nunca desde el navegador.

export type Tiempo = { temperatura: number; codigo: number; hora: string };

const URL_TIEMPO =
  "https://api.open-meteo.com/v1/forecast?latitude=40.4168&longitude=-3.7038&current=temperature_2m,weather_code&timezone=Europe%2FMadrid";

export async function leerTiempoMadrid(): Promise<Tiempo> {
  // ISR del dato: el tiempo no cambia de un minuto a otro, así que la
  // respuesta se guarda en la caché de Next.js 30 minutos y luego se renueva.
  const respuesta = await fetch(URL_TIEMPO, { next: { revalidate: 1800 } });
  if (!respuesta.ok) {
    throw new Error(`Open-Meteo respondió ${respuesta.status}`);
  }
  const datos = await respuesta.json();
  return {
    temperatura: Math.round(datos.current.temperature_2m),
    codigo: datos.current.weather_code,
    hora: datos.current.time,
  };
}

// Códigos WMO que usa Open-Meteo, agrupados en lo que le importa a AforoYa:
// con mal tiempo la gente que corre por la calle se mete en el gimnasio.
export function describirTiempo(codigo: number): { texto: string; efecto: "mas" | "menos" | "normal" } {
  if (codigo === 0) return { texto: "Despejado", efecto: "menos" };
  if (codigo >= 1 && codigo <= 3) return { texto: "Nubes y claros", efecto: "normal" };
  if (codigo === 45 || codigo === 48) return { texto: "Niebla", efecto: "normal" };
  if (codigo >= 51 && codigo <= 67) return { texto: "Lluvia", efecto: "mas" };
  if (codigo >= 71 && codigo <= 77) return { texto: "Nieve", efecto: "mas" };
  if (codigo >= 80 && codigo <= 82) return { texto: "Chubascos", efecto: "mas" };
  if (codigo >= 95 && codigo <= 99) return { texto: "Tormenta", efecto: "mas" };
  return { texto: "Tiempo desconocido", efecto: "normal" };
}
