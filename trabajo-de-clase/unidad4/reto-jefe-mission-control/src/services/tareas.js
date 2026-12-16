// Capa de red: fetch + validación con Zod. Los componentes no ven ni URLs ni fetch
import { ZodError } from "zod";
import { esquemaListaTareas, esquemaTarea } from "../schemas/tarea.js";

const API = `${import.meta.env.VITE_API_URL}/tareas`;

// Errores distinguibles por el usuario: red, HTTP o datos con forma inesperada
export class ErrorApi extends Error {
  constructor(tipo, mensaje) {
    super(mensaje);
    this.name = "ErrorApi";
    this.tipo = tipo;
  }
}

async function pedir(url, opciones) {
  let respuesta;
  try {
    respuesta = await fetch(url, opciones);
  } catch {
    throw new ErrorApi("red", "No hay conexión con la API. ¿Está arrancado json-server (npm run api)?");
  }
  if (!respuesta.ok) {
    throw new ErrorApi("http", `El servidor respondió ${respuesta.status}.`);
  }
  return respuesta.json();
}

function validar(esquema, datos) {
  try {
    return esquema.parse(datos);
  } catch (error) {
    if (error instanceof ZodError) {
      throw new ErrorApi("datos", "El servidor devolvió datos con un formato inesperado.");
    }
    throw error;
  }
}

const JSON_CABECERAS = { "Content-Type": "application/json" };

export async function obtenerTareas() {
  return validar(esquemaListaTareas, await pedir(API));
}

export async function crearTarea(tarea) {
  const datos = await pedir(API, { method: "POST", headers: JSON_CABECERAS, body: JSON.stringify(tarea) });
  return validar(esquemaTarea, datos);
}

export async function borrarTarea(id) {
  await pedir(`${API}/${id}`, { method: "DELETE" });
  return id;
}

export async function cambiarEstado({ id, estado }) {
  const datos = await pedir(`${API}/${id}`, {
    method: "PATCH",
    headers: JSON_CABECERAS,
    body: JSON.stringify({ estado }),
  });
  return validar(esquemaTarea, datos);
}
