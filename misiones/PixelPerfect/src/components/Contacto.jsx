import { useState } from "react";
import Boton from "./Boton.jsx";

const campo =
  "mt-2 block min-h-11 w-full rounded-xl bg-papel px-4 text-tinta ring-1 ring-noche/25 ring-inset placeholder:text-tinta-suave focus-visible:outline-3 focus-visible:outline-noche";

// Formulario de demo. No envía nada: es una maqueta y la página lo dice.
export default function Contacto() {
  const [gimnasio, setGimnasio] = useState("");
  const [email, setEmail] = useState("");
  const [tipo, setTipo] = useState("barrio");
  const [enviado, setEnviado] = useState(false);

  function enviar(evento) {
    evento.preventDefault();
    setEnviado(true);
  }

  return (
    <section id="contacto" className="bg-verde text-noche">
      <div className="mx-auto grid max-w-6xl gap-10 px-margen py-seccion md:px-8 lg:grid-cols-2 lg:gap-16 lg:py-seccion-grande">
        <div>
          <h2 className="titular text-5xl md:text-7xl">Entrena sin esperas.</h2>
          <p className="mt-5 max-w-md text-lg">
            Déjanos tu contacto y te enseñamos AforoYa funcionando, con el semáforo de tu propio gimnasio.
          </p>
        </div>

        {enviado ? (
          <p role="status" className="self-center rounded-pastilla bg-noche p-8 text-xl text-niebla">
            Hecho. Escribiremos a <strong className="break-all">{email}</strong> para enseñarle AforoYa a{" "}
            <strong>{gimnasio}</strong>.
          </p>
        ) : (
          <form onSubmit={enviar} className="space-y-5">
            <div>
              <label htmlFor="gimnasio" className="font-semibold">
                Nombre del gimnasio
              </label>
              <input
                id="gimnasio"
                required
                autoComplete="organization"
                value={gimnasio}
                onChange={(e) => setGimnasio(e.target.value)}
                className={campo}
              />
            </div>
            <div>
              <label htmlFor="email" className="font-semibold">
                Email de contacto
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="tu@gimnasio.es"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={campo}
              />
            </div>
            <fieldset>
              <legend className="font-semibold">Qué tienes</legend>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-6">
                {[
                  { valor: "barrio", texto: "Un gimnasio de barrio" },
                  { valor: "cadena", texto: "Una cadena con app" },
                ].map((opcion) => (
                  <label key={opcion.valor} className="flex min-h-11 items-center gap-3">
                    <input
                      type="radio"
                      name="tipo"
                      value={opcion.valor}
                      checked={tipo === opcion.valor}
                      onChange={(e) => setTipo(e.target.value)}
                      className="size-5 accent-noche"
                    />
                    {opcion.texto}
                  </label>
                ))}
              </div>
            </fieldset>
            {/* El primario es verde y aquí el fondo ya es verde: className lo
                sobrescribe y twMerge (en cn) quita bg-verde y deja bg-noche. */}
            <Boton
              como="button"
              type="submit"
              className="w-full bg-noche text-niebla shadow-none hover:bg-noche-alta focus-visible:outline-noche sm:w-auto"
            >
              Quiero ver la demo
            </Boton>
            <p className="text-sm">Es una maqueta: el formulario no envía nada.</p>
          </form>
        )}
      </div>
    </section>
  );
}
