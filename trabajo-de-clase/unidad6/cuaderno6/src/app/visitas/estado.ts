// Lo que devuelve la acción: el resultado, no una excepción.
// Devuelve también los campos para reponerlos (React 19 vacía el formulario tras la acción).
export interface Estado {
  ok: boolean;
  mensaje: string;
  campos?: { autor: string; mensaje: string };
  envio: number; // marca de cada envío: sirve de key para reiniciar los campos
}

export const estadoInicial: Estado = { ok: false, mensaje: "", envio: 0 };
