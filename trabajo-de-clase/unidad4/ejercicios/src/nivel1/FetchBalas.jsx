// 1.3 Un fetch a prueba de balas + 1.4 Autopsia en DevTools
import { useState } from "react";
import { obtenerUsuario } from "./usuarios.js";

export default function FetchBalas() {
  const [salida, setSalida] = useState("");

  async function probar(id) {
    try {
      const usuario = await obtenerUsuario(id);
      console.log(usuario.name);
      setSalida(`Usuario ${id}: ${usuario.name}`);
    } catch (error) {
      console.error(error);
      setSalida(`Error con el usuario ${id}: ${error.message}`);
    }
  }

  return (
    <section className="tarjeta">
      <h2>1.3 Un fetch a prueba de balas</h2>
      <button onClick={() => probar(1)}>obtenerUsuario(1)</button>
      <button onClick={() => probar(9999)}>obtenerUsuario(9999)</button>
      {salida && <p className={salida.startsWith("Error") ? "aviso-error" : "exito"}>{salida}</p>}
      <p className="suave">
        Sin la comprobación de <code>respuesta.ok</code>, el 9999 no lanza nada: la API devuelve <code>{"{}"}</code> con
        un 404 y se pinta <code>undefined</code>. Moraleja: <strong>fetch no rechaza la promesa con un 404</strong>.
      </p>

      <h2>1.4 Autopsia en DevTools (Network, filtro Fetch/XHR)</h2>
      <pre>{`Petición correcta
  Método y URL: GET https://jsonplaceholder.typicode.com/users/1
  Estado: 200 OK -> la petición fue bien y el cuerpo trae el recurso
  content-type: application/json; charset=utf-8
  access-control-allow-origin: http://localhost:5173 (el servidor permite el origen de Vite: CORS)
  Cuerpo: { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz", ... }

Petición que falla
  Método y URL: GET https://jsonplaceholder.typicode.com/users/9999
  Estado: 404 Not Found -> el recurso no existe (error del cliente, no de la red)
  content-type: application/json; charset=utf-8
  Cuerpo: {}  (vacío: por eso hay que mirar respuesta.ok y no fiarse de que llegue algo)`}</pre>
    </section>
  );
}
