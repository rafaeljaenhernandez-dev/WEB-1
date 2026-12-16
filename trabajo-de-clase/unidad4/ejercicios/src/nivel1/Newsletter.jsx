// 1.2 Tu primer formulario con register (React Hook Form sin Zod)
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function Newsletter() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const [enviado, setEnviado] = useState(null);

  // Comprobación clave: al teclear NO aparece "render" en cada pulsación,
  // porque los inputs no son controlados (RHF lee el DOM con refs).
  // Con un useState por campo saldría un render por cada letra.
  console.log("render Newsletter");

  async function onSubmit(data) {
    console.log(data);
    await new Promise((r) => setTimeout(r, 1000)); // envío simulado
    setEnviado(data.alias);
  }

  return (
    <section className="tarjeta">
      <h2>1.2 Alta en la newsletter</h2>
      <form className="formulario" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="campo">
          <label htmlFor="alias">Alias</label>
          <input
            id="alias"
            {...register("alias", {
              required: "El alias es obligatorio",
              minLength: { value: 3, message: "Mínimo 3 caracteres" },
            })}
          />
          {errors.alias && <p className="campo-error">{errors.alias.message}</p>}
        </div>

        <div className="campo">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Ese email no tiene buena pinta" },
            })}
          />
          {errors.email && <p className="campo-error">{errors.email.message}</p>}
        </div>

        <button className="principal" disabled={isSubmitting}>
          {isSubmitting ? "Enviando…" : "Suscribirme"}
        </button>
      </form>
      {enviado && <p className="exito">¡Bienvenida/o, {enviado}! Revisa tu correo.</p>}
      <p className="suave">Abre la consola y teclea: el mensaje «render Newsletter» no se repite con cada letra.</p>
    </section>
  );
}
