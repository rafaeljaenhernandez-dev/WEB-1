import { z } from "zod";

// Esquema del formulario "Pide una demo" (Zod, como en la M4). Lo usa la
// Server Action para validar en el servidor, que es donde no se puede saltar.

export const esquemaDemo = z.object({
  gimnasio: z
    .string()
    .trim()
    .min(3, "Escribe el nombre del gimnasio (al menos 3 letras)")
    .max(60, "El nombre admite como mucho 60 caracteres"),
  email: z.email("Escribe un email válido, p. ej. gerencia@tugimnasio.es"),
  // Los inputs siempre dan texto: coerce lo pasa a número antes de validar.
  plazas: z.coerce
    .number({ error: "Indica las plazas con un número" })
    .int("Las plazas tienen que ser un número entero")
    .min(10, "AforoYa es para gimnasios de 10 plazas o más")
    .max(5000, "¿Más de 5000 plazas? Escríbenos directamente"),
  tornos: z.enum(["si", "no"], { error: "Dinos si tu gimnasio tiene tornos" }),
  mensaje: z.string().trim().max(500, "El mensaje admite como mucho 500 caracteres").optional(),
});

export type SolicitudDemo = z.infer<typeof esquemaDemo>;

export type EstadoDemo = {
  ok: boolean;
  mensaje: string;
  errores: Partial<Record<keyof SolicitudDemo, string[]>>;
  // Lo que se escribió, para volver a rellenar el formulario si hay errores
  // (React 19 vacía el <form> al terminar la acción).
  valores: Record<string, string>;
};

export const estadoDemoInicial: EstadoDemo = { ok: false, mensaje: "", errores: {}, valores: {} };

// De FormData a objeto plano, sin los campos internos de React ($ACTION_…).
export function leerFormulario(formData: FormData): Record<string, string> {
  const valores: Record<string, string> = {};
  for (const [clave, valor] of formData.entries()) {
    if (!clave.startsWith("$") && typeof valor === "string") valores[clave] = valor;
  }
  return valores;
}

export function validarDemo(valores: Record<string, string>): EstadoDemo {
  // Un campo vacío llega como "". En el mensaje significa "no hay mensaje".
  // En las plazas hay que pasarlo a undefined: z.coerce convertiría "" en 0
  // y el error diría "10 plazas o más" en vez de que falta el número.
  const datos = { ...valores, mensaje: valores.mensaje || undefined, plazas: valores.plazas || undefined };
  const resultado = esquemaDemo.safeParse(datos);
  if (!resultado.success) {
    return {
      ok: false,
      mensaje: "Revisa los campos marcados.",
      errores: z.flattenError(resultado.error).fieldErrors,
      valores,
    };
  }
  return {
    ok: true,
    mensaje: `¡Hecho! Te escribiremos a ${resultado.data.email} para enseñarte AforoYa en ${resultado.data.gimnasio}.`,
    errores: {},
    valores: {},
  };
}
