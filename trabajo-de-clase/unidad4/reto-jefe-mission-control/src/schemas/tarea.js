import { z } from "zod";

export const ESTADOS = ["pendiente", "en-curso", "hecha"];
export const ETIQUETAS_ESTADO = { pendiente: "⏳ Pendiente", "en-curso": "🚧 En curso", hecha: "✅ Hecha" };

// Piezas compartidas entre el formulario y las respuestas
const estado = z.enum(ESTADOS, { error: "Elige un estado" });
const prioridad = z.number({ error: "La prioridad es un número" }).int().min(1, "Mínimo 1").max(3, "Máximo 3");

// Formulario de creación: aquí sí van las reglas de negocio (longitudes mínimas)
export const esquemaFormularioTarea = z.object({
  titulo: z.string().trim().min(4, "El título necesita al menos 4 caracteres").max(80, "Máximo 80 caracteres"),
  responsable: z.string().trim().min(2, "¿Quién se encarga?"),
  prioridad: z.coerce.number({ error: "La prioridad es un número" }).pipe(prioridad),
  estado,
});

// Respuesta del servidor: se comprueba la FORMA (tipos y valores posibles), no
// las reglas del formulario. Antes reutilizaba las del formulario y una sola tarea
// creada por otra vía con un título corto tumbaba la lista entera (ver README,
// «Regresión documentada»). json-server genera ids de texto: el id es string.
export const esquemaTarea = z.object({
  id: z.string(),
  titulo: z.string(),
  responsable: z.string(),
  prioridad,
  estado,
});
export const esquemaListaTareas = z.array(esquemaTarea);
