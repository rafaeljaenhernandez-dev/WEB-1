// 1.1 El botón de la captura: solo utilidades, sin CSS propio
export default function BotonCaptura() {
  return (
    <main className="grid place-items-center p-16">
      <button
        className="cursor-pointer rounded-xl bg-violet-600 px-6 py-2.5 font-semibold text-white shadow-md transition duration-200 hover:bg-violet-700 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:outline-hidden"
      >
        Crear cuenta
      </button>
      {/*
        bg-violet-600            fondo violeta intenso
        text-white font-semibold texto blanco en seminegrita
        rounded-xl               esquinas bien redondeadas
        px-6 py-2.5              padding generoso en horizontal, moderado en vertical
        shadow-md                sombra suave
        hover:bg-violet-700      al pasar el ratón el violeta se oscurece
        hover:shadow-lg          ...y la sombra crece
        transition duration-200  todo con una transición suave
        focus-visible:ring-4 ring-violet-300 ring-offset-2  anillo violeta claro separado del borde (solo con teclado)
        focus-visible:outline-hidden  quita el contorno azul del navegador
        cursor-pointer           en la v4 los botones ya no traen la mano por defecto
      */}
    </main>
  );
}
