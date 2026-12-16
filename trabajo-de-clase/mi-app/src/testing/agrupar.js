// Ejercicio 3 · toBe o no toBe
export function agruparPorNivel(alumnos) {
  const grupos = {};
  for (const alumno of alumnos) {
    grupos[alumno.nivel] ??= [];
    grupos[alumno.nivel].push(alumno);
  }
  return grupos;
}
