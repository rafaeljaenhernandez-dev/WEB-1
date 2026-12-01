import Boton from "./Boton.jsx";
import { IconoFlecha } from "./Iconos.jsx";
import WidgetAforo from "./WidgetAforo.jsx";

// Portada: una columna en móvil y, desde lg (1024 px), una rejilla de
// 12 columnas con el texto en 7 y el widget en 5.
// ★ animate-entrada es la utilidad del bonus, registrada en @theme;
// motion-safe: la quita si el sistema pide reducir el movimiento.
export default function Portada() {
  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-6xl gap-12 motion-safe:animate-entrada px-margen pt-10 pb-seccion md:px-8 md:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-20"
    >
      <div className="lg:col-span-7">
        <h1 className="titular text-5xl xs:text-6xl md:text-7xl xl:text-8xl">
          Tu gimnasio, sin colas <span className="text-rojo-oscuro dark:text-rojo">a las siete.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-tinta-suave md:text-xl dark:text-niebla-suave">
          AforoYa lee los tornos de tu gimnasio y enseña a tus socios el aforo en directo, con un semáforo, antes de
          salir de casa. Ellos eligen la hora tranquila y tú dejas de colapsar por la tarde.
        </p>
        <div className="mt-8 flex flex-col gap-3 xs:flex-row">
          <Boton href="#contacto">Pide una demo</Boton>
          <Boton href="#como-funciona" variante="secundario">
            Mira cómo funciona
            <IconoFlecha className="size-4" />
          </Boton>
        </div>
      </div>

      <div className="max-w-lg lg:col-span-5 lg:max-w-none">
        <WidgetAforo />
      </div>
    </section>
  );
}
