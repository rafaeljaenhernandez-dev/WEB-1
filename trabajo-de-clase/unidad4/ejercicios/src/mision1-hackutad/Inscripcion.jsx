import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LENGUAJES, NIVELES, TALLAS, esquemaInscripcion } from "./esquema.js";

const VALORES_INICIALES = {
  nombre: "",
  email: "",
  nivel: "",
  lenguajes: [], // array desde el principio para los checkboxes
  github: "",
  tallaCamiseta: "",
  aceptaNormas: false,
};

function Error({ campo }) {
  return campo ? <p className="campo-error">{campo.message}</p> : null;
}

// onEnviar: quién recibe los datos validados. Por defecto, la consola (el envío es simulado);
// en los tests se pasa un espía.
export default function Inscripcion({ onEnviar = (datos) => console.log("Inscripción:", datos) }) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaInscripcion), defaultValues: VALORES_INICIALES });
  const [mensaje, setMensaje] = useState("");

  // Reto: contador en vivo. watch se suscribe al campo, así que ESTE componente
  // se re-renderiza con cada tecla del nombre (el resto de campos no lo provocan).
  const nombre = watch("nombre");

  async function onSubmit(datos) {
    await new Promise((r) => setTimeout(r, 1000)); // envío simulado
    onEnviar(datos);
    setMensaje("¡Inscripción recibida! 🎉");
    reset();
  }

  return (
    <section className="tarjeta">
      <h2>📋 Inscripción a HackU-tad 2026</h2>
      <form className="formulario" onSubmit={handleSubmit(onSubmit)} onChange={() => setMensaje("")} noValidate>
        <div className="campo">
          <label htmlFor="nombre">
            Nombre <span className="suave">({nombre.length}/40)</span>
          </label>
          <input id="nombre" {...register("nombre")} />
          <Error campo={errors.nombre} />
        </div>

        <div className="campo">
          <label htmlFor="email-h">Email</label>
          <input id="email-h" type="email" {...register("email")} />
          <Error campo={errors.email} />
        </div>

        <div className="campo">
          <label htmlFor="nivel">Nivel</label>
          <select id="nivel" {...register("nivel")}>
            <option value="">Elige…</option>
            {NIVELES.map((nivel) => (
              <option key={nivel} value={nivel}>
                {nivel}
              </option>
            ))}
          </select>
          <Error campo={errors.nivel} />
        </div>

        <fieldset className="campo">
          <legend>Lenguajes</legend>
          <div className="casillas">
            {LENGUAJES.map((lenguaje) => (
              <label key={lenguaje}>
                <input type="checkbox" value={lenguaje} {...register("lenguajes")} /> {lenguaje}
              </label>
            ))}
          </div>
          <Error campo={errors.lenguajes} />
        </fieldset>

        <div className="campo">
          <label htmlFor="github">GitHub (obligatorio en avanzada)</label>
          <input id="github" placeholder="https://github.com/…" {...register("github")} />
          <Error campo={errors.github} />
        </div>

        <div className="campo">
          <label htmlFor="talla">Talla de camiseta</label>
          <select id="talla" {...register("tallaCamiseta")}>
            <option value="">Elige…</option>
            {TALLAS.map((talla) => (
              <option key={talla}>{talla}</option>
            ))}
          </select>
          <Error campo={errors.tallaCamiseta} />
        </div>

        <div className="campo">
          <label>
            <input type="checkbox" {...register("aceptaNormas")} /> Acepto las normas de la hackathon
          </label>
          <Error campo={errors.aceptaNormas} />
        </div>

        <button className="principal" disabled={isSubmitting}>
          {isSubmitting ? "Enviando…" : "Inscribirme"}
        </button>
      </form>
      {mensaje && <p className="exito">{mensaje}</p>}
    </section>
  );
}
