import { z } from "zod";

export const NIVELES = ["principiante", "intermedia", "avanzada"];
export const LENGUAJES = ["JavaScript", "Python", "Java", "C#", "Go", "Rust"];
export const TALLAS = ["S", "M", "L", "XL"];

export const esquemaInscripcion = z
  .object({
    nombre: z.string().trim().min(3, "El nombre necesita al menos 3 caracteres").max(40, "Máximo 40 caracteres"),
    email: z.email("Ese email no cuela"),
    nivel: z.enum(NIVELES, { error: "Elige tu nivel" }),
    lenguajes: z.array(z.string()).min(1, "Marca al menos un lenguaje"),
    github: z.url("Pon una URL completa (https://…)").optional().or(z.literal("")),
    tallaCamiseta: z.enum(TALLAS, { error: "Elige una talla" }),
    aceptaNormas: z.literal(true, { error: "Tienes que aceptar las normas" }),
  })
  // Validación cruzada: .refine recibe el objeto entero y con path
  // el error se cuelga del campo github (sin path iría a la raíz y no se vería)
  .refine((datos) => datos.nivel !== "avanzada" || (datos.github ?? "") !== "", {
    message: "En nivel avanzada el GitHub es obligatorio",
    path: ["github"],
  });
