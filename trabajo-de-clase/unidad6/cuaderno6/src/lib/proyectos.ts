// Datos del portfolio, tipados. Se leen en Server Components: no viajan como JS al cliente.
export interface Proyecto {
  slug: string;
  titulo: string;
  resumen: string;
  descripcion: string;
  tecnologias: string[];
  anio: number;
}

export const PROYECTOS: Proyecto[] = [
  {
    slug: "oraculo",
    titulo: "El Oráculo",
    resumen: "Mi primera web en JavaScript puro.",
    descripcion: "Preguntas al oráculo con respuestas aleatorias, historial y DOM manipulado a mano, sin frameworks.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    anio: 2026,
  },
  {
    slug: "atlas-multiverso",
    titulo: "Atlas multiverso",
    resumen: "SPA en Vite y TypeScript con la Rick and Morty API.",
    descripcion: "Búsqueda paginada, caché en Map, favoritos en localStorage, estadísticas con Object.groupBy e import() dinámico.",
    tecnologias: ["TypeScript", "Vite", "fetch"],
    anio: 2026,
  },
  {
    slug: "mission-control",
    titulo: "Mission Control",
    resumen: "Gestor de tareas con React, Zod y TanStack Query.",
    descripcion: "CRUD contra json-server con mutaciones e invalidación, respuestas validadas con Zod y errores distinguibles.",
    tecnologias: ["React", "Zod", "TanStack Query"],
    anio: 2026,
  },
  {
    slug: "pulseboard",
    titulo: "PulseBoard",
    resumen: "Dashboard con Tailwind v4 y modo oscuro.",
    descripcion: "Sidebar, métricas, gráfico de barras y tabla de transacciones con una librería de componentes propia.",
    tecnologias: ["React", "Tailwind CSS"],
    anio: 2026,
  },
];

export function getProyecto(slug: string): Proyecto | undefined {
  return PROYECTOS.find((proyecto) => proyecto.slug === slug);
}
