// 1.1 Zod en el laboratorio (sin React): npm run laboratorio
import { z } from "zod";

const esquemaJugador = z.object({
  alias: z.string().min(3, "El alias necesita al menos 3 caracteres"),
  email: z.email("Ese email no cuela"),
  nivel: z.coerce.number().int().min(1).max(99),
});

// 1. parse con un objeto correcto: devuelve los datos ya validados
console.log("1. Correcto:", esquemaJugador.parse({ alias: "Nova", email: "nova@u-tad.com", nivel: 12 }));

// 2. nivel como string: z.coerce lo convierte a número
const convertido = esquemaJugador.parse({ alias: "Kai", email: "kai@u-tad.com", nivel: "42" });
console.log("2. Coerción:", convertido.nivel, typeof convertido.nivel); // 42 number

// 3. Objeto inválido con parse: lanza un ZodError
const invalido = { alias: "Yo", email: "no-es-un-email", nivel: 150 };
try {
  esquemaJugador.parse(invalido);
} catch (error) {
  console.log("3. parse lanza:", error.name);
}

// 4. El mismo con safeParse: no lanza, devuelve { success, error }
const resultado = esquemaJugador.safeParse(invalido);
console.log("4. safeParse success:", resultado.success);
for (const issue of resultado.error.issues) {
  console.log(`   - ${issue.path.join(".")}: ${issue.message}`);
}

// ¿Cuándo cada uno?
// - parse: cuando un dato malo es un error de verdad y quiero que salte una
//   excepción (por ejemplo, validar la respuesta de un API dentro de una queryFn:
//   el throw lleva la query a isError).
// - safeParse: cuando el dato malo es algo esperable y quiero decidir qué hacer
//   sin try/catch (por ejemplo, datos de un formulario o de localStorage).
