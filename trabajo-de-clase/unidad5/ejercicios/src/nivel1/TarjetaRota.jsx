// 1.3 La tarjeta en guerra consigo misma, ya arreglada
//
// Original:
// <article className="block flex w-[303px] max-w-sm p-2 p-6 text-left text-center rounded-lg rounded-[13px] bg-white shadow-md m-[17px]">
//   <h2 className="text-xl text-[19px] font-bold font-light">Oferta especial</h2>
//   <p className="mt-[9px] text-gray-600">Solo hoy, envío gratis.</p>
// </article>
//
// Cambios:
// - "block flex": las dos tocan display. Me quedo con flex (y flex-col para que
//   título y texto vayan uno debajo del otro) y gap-2 en vez del mt-[9px].
// - "w-[303px] max-w-sm": un ancho mágico que además choca con max-w-sm.
//   w-full max-w-sm: ocupa lo que haya y como mucho 24rem.
// - "p-2 p-6": dos paddings. Me quedo con p-6 (24 px, de la escala).
// - "text-left text-center": se pisan. Elijo text-center, que es lo que pide una oferta.
// - "rounded-lg rounded-[13px]": me quedo con rounded-xl (12 px), el valor de la escala más cercano.
// - "m-[17px]": margen arbitrario. Mejor que el margen lo ponga el padre; aquí m-4 (16 px).
// - "text-xl text-[19px]": me quedo con text-xl (20 px), de la escala tipográfica.
// - "font-bold font-light": se contradicen. Un titular de oferta va en font-bold.
// - "mt-[9px]": sobra con el gap-2 del contenedor.
//
// ¿Quién gana cuando dos utilidades chocan en el mismo elemento? No el orden en
// el atributo class: gana la que Tailwind haya escrito después en la hoja CSS
// generada (con igual especificidad, la última regla). Ese orden lo decide
// Tailwind, no tú, y puede cambiar entre versiones, así que la respuesta
// honesta es «no se sabe con certeza». Cuando las clases llegan por props
// (className="px-8" sobre un px-4 base) lo resuelve tailwind-merge, normalmente
// envuelto en una función cn() junto con clsx.

export default function TarjetaRota() {
  return (
    <main className="grid place-items-center p-12">
      <article className="m-4 flex w-full max-w-sm flex-col gap-2 rounded-xl bg-white p-6 text-center shadow-md dark:bg-slate-900">
        <h2 className="text-xl font-bold">Oferta especial</h2>
        <p className="text-gray-600 dark:text-gray-400">Solo hoy, envío gratis.</p>
      </article>
    </main>
  );
}
