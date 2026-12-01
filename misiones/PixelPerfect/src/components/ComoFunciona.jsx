import { IconoMotor, IconoMovil, IconoTorno } from "./Iconos.jsx";

const pasos = [
  {
    Icono: IconoTorno,
    titulo: "Tu torno cuenta",
    texto: "Cada entrada y cada salida. Sin cámaras, sin apps para tu recepción, sin trabajo extra.",
  },
  {
    Icono: IconoMotor,
    titulo: "El motor calcula",
    texto: "El aforo en tiempo real, el color del semáforo y la previsión de las horas tranquilas.",
  },
  {
    Icono: IconoMovil,
    titulo: "Tus socios lo ven",
    texto: "En tu web o en tu app. Eligen la hora y llegan cuando hay sitio.",
  },
];

// Tres pasos en fila: flex porque es una secuencia en una sola dirección
// (columna en móvil y fila desde md). El número sí aporta: es el orden.
export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-margen py-seccion md:px-8 lg:py-seccion-grande">
      <h2 className="titular max-w-3xl text-4xl md:text-6xl">
        Del torno al móvil en <span className="text-verde-oscuro dark:text-verde">menos de 5 segundos.</span>
      </h2>

      <ol className="mt-12 flex flex-col gap-10 md:flex-row md:gap-8">
        {pasos.map(({ Icono, titulo, texto }, indice) => (
          <li key={titulo} className="flex-1 border-t-2 border-tinta pt-6 dark:border-niebla">
            <div className="flex items-center justify-between">
              <Icono className="size-9 text-verde-oscuro dark:text-verde" />
              <span className="text-sm font-semibold text-tinta-suave tabular-nums dark:text-niebla-suave">
                Paso {indice + 1} de {pasos.length}
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-bold">{titulo}</h3>
            <p className="mt-2 text-tinta-suave dark:text-niebla-suave">{texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
