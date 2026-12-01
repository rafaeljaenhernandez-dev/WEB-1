# 🚦 Pixel Perfect · Landing page de AforoYa

Misión M5 · Pixel Perfect, de Web Development I. *«Utility-first o nada.»*

La landing page de **AforoYa**, nuestro proyecto de Proyectos III: un servicio que lee los tornos de un gimnasio y enseña a sus socios el aforo en directo con un semáforo (verde, ámbar y rojo), para que elijan la hora tranquila. La página va dirigida al gimnasio, que es quien paga. Está maquetada con **Tailwind CSS v4** sobre React 19 y Vite: es mobile-first, tiene modo oscuro y su propio sistema de diseño en `@theme`.

## Cómo arrancarla

Necesita Node.js 22 o superior.

```bash
cd misiones/PixelPerfect
npm install
npm run dev      # http://localhost:5173
```

`npm run build` genera la versión de producción en `dist/` (no se sube al repositorio).

Qué probar:

1. Abre DevTools en modo responsive y mira la página a **360, 768 y 1280 px**. No hay scroll horizontal en ninguno.
2. Pulsa el botón de la luna (arriba a la derecha) para cambiar a oscuro. La elección se guarda y, si nunca has elegido, la página sigue al sistema.
3. Mueve la hora en el widget: el aforo, la luz del semáforo, las personas dentro y la próxima hora tranquila cambian con ella.
4. Recorre la página con el tabulador: el primer Tab enseña «Saltar al contenido» y todos los controles tienen el foco visible.
5. Activa «reducir movimiento» en el sistema: la animación de entrada de la portada desaparece.

## Estructura

```
PixelPerfect/
├── index.html
├── package.json          React 19, Vite, tailwindcss + @tailwindcss/vite, clsx, tailwind-merge y la letra Archivo
├── vite.config.js        plugins react() y tailwindcss()
├── public/favicon.svg
└── src/
    ├── main.jsx
    ├── index.css         @import "tailwindcss", @custom-variant dark, @theme (tokens y bonus) y @utility titular
    ├── App.jsx           orden de las secciones y el tema
    ├── lib/cn.js         cn() = twMerge(clsx(...))
    ├── hooks/useTema.js  claro u oscuro: clase .dark en <html> + localStorage
    ├── datos/aforo.js    datos simulados (curva del día, encuesta, barrio) y las clases de cada luz
    └── components/
        ├── Cabecera.jsx      logo, menú (desde lg), botón de tema y botón de demo
        ├── Portada.jsx       titular, botones y widget; 12 columnas desde lg
        ├── WidgetAforo.jsx   el widget del semáforo con la hora en un range
        ├── TiraBarrio.jsx    aforo de varios gimnasios en pastillas con flex-wrap
        ├── Problema.jsx      el problema y la encuesta
        ├── Semaforo.jsx      las tres luces y la curva del día en una rejilla de 17 columnas
        ├── ComoFunciona.jsx  los tres pasos, del torno al móvil
        ├── Planes.jsx        las dos líneas de negocio
        ├── Contacto.jsx      formulario de demo (no envía nada)
        ├── Pie.jsx
        ├── Boton.jsx         botón con variantes por prop y className que sobrescribe con cn()
        ├── Marca.jsx         el logotipo
        └── Iconos.jsx        iconos SVG propios, mismo trazo
```

## Decisiones

- **Configuración CSS-first.** No hay `tailwind.config.js`. Tailwind entra por el plugin `@tailwindcss/vite` y en `index.css` solo hay `@import "tailwindcss"`, el bloque `@theme` y una utilidad propia.
- **Sistema de diseño en `@theme`.** Todos los colores de la página son tokens propios: el papel y la tinta del tema claro, la noche y la niebla del oscuro y las tres luces del semáforo. Cada luz tiene un tono `-oscuro` para usarlo como texto sobre el papel, porque el verde, el ámbar y el rojo puros no llegan a 4.5:1 sobre un fondo claro. El espaciado de las secciones también es un token (`py-seccion`, `py-seccion-grande`, `px-margen`), así que todas respiran igual. Hay además un corte propio, `xs` (30rem), para los móviles grandes, la letra (`font-display`) y la curva de animación (`ease-salida`).
- **Mobile-first.** Las clases sin prefijo son el móvil de 360 px y cada prefijo añade algo: `xs:` pone los dos botones de la portada en fila, `sm:` pone la leyenda del semáforo en 3 columnas, `md:` pone en fila los pasos y los planes, `lg:` reparte la portada en 12 columnas y enseña el menú. El menú espera a `lg:` porque a 768 px sus cuatro enlaces no caben en una línea junto al logo y los botones.
- **Flex o Grid.** Uso Flex para lo que va en una sola dirección: la cabecera, los botones, los pasos, las pastillas del barrio (con `flex-wrap`) y el semáforo del widget. Uso Grid para lo que se reparte en filas y columnas: la portada (12 columnas), la leyenda, los planes y la curva del día (`grid-cols-17`, una columna por hora). No hay ningún `absolute` para colocar cosas.
- **Modo oscuro.** `dark:` va con criterio: el widget y el plan para cadenas son oscuros en los dos temas, como en el móvil, y la sección de contacto es verde en los dos temas. Todo lo demás cambia de papel a noche. Los contrastes están calculados en los dos temas: el texto secundario está por encima de 5.5:1 y el texto de color usa la variante `-oscuro` en claro y la pura en oscuro.
- **Dirección visual.** La página es el semáforo: el logo, la luz del widget, las pastillas del barrio y la curva usan los mismos tres colores con el mismo significado. Los titulares van en Archivo ancha y muy negra (la letra que usamos en el Sprint 2 de Proyectos III), con la utilidad propia `titular`.
- **★ Bonus.** `@keyframes entrada` está dentro de `@theme` y `--animate-entrada` la registra como utilidad `animate-entrada`. Se usa una sola vez, en la portada, con `motion-safe:` para respetar `prefers-reduced-motion`.

## Uso de IA

Usé **Claude** (Claude Code) como pareja de diseño y de código.

Prompts reales:
- Le adjunté el PDF del enunciado de la M5 y le escribí: *«ahi tienes vamos a hacerla, solo con cosas que ya hemos visto en clase»*.
- *«hazmelo en C:\Users\rafaj\Desktop\INSO 3A\1 CUATRI\WEB-1\misiones»*.

Qué hizo la IA: propuso hacer la landing de AforoYa con los textos y los datos de nuestra web del Sprint 2, el sistema de diseño (tokens de `@theme`) y la maqueta de cada sección, y escribió el código por fases, cada una con su commit:

| Fase | Qué se añadió |
|------|---------------|
| 1 | Proyecto Vite + React + Tailwind v4 instalado con npm, `@theme` con los tokens y `cn()` |
| 2 | Cabecera, portada y widget del semáforo |
| 3 | Problema, semáforo con la curva del día y cómo funciona |
| 4 | Planes, contacto y pie |
| 5 | Modo oscuro con botón y `useTema` |
| 6 | Bonus: `@keyframes` registrada en `@theme` |
| 7 | Este README |

Cómo se verificó:
- `npm run build` pasa sin avisos, y en el CSS generado están `grid-cols-17`, `animate-entrada`, `@keyframes entrada`, las variantes `xs:` y la variante `dark` con `.dark`.
- En un navegador controlado por script se hicieron capturas a 360, 768 y 1280 px en claro y en oscuro. En las seis, `scrollWidth` es igual al ancho de la ventana (no hay scroll horizontal). Con las capturas se arreglaron dos cosas: el menú partía los enlaces en dos líneas a 768 px y las cifras de la encuesta se partían («85» y «%» en líneas distintas).
- El botón de tema pone la clase `.dark` y guarda `oscuro` en `localStorage`; el range de la hora cambia el widget (a las 10:00 marca 23 % y verde); el formulario enseña el mensaje en `role="status"`. No sale ningún error en la consola.
- Los contrastes se calcularon con la fórmula de WCAG de la Unidad 5. Por ejemplo, el ámbar oscuro sobre el papel da 6.26:1 y la niebla suave sobre la noche, 8.86:1. El rojo puro sobre el fondo del widget en oscuro daba 4.18:1, así que ese texto pasó a `text-xl font-bold`, que cuenta como texto grande (mínimo 3:1).

**Hecho por mí:** elegí hacer la landing de nuestro proyecto de PRO3 y revisé el código sección a sección con el PDF de la Unidad 5 (Tailwind CSS) y el material extra de breakpoints.

## Autopsia

1. **Modo oscuro manual con `@custom-variant dark` y no solo con `prefers-color-scheme`.**
   - Por defecto, `dark:` sigue la preferencia del sistema y no deja cambiarla desde la página. Con `@custom-variant dark (&:where(.dark, .dark *));` la variante depende de la clase `.dark` en `<html>`, que pone `useTema`. Así hay un botón, la elección se guarda y la primera vez se respeta el sistema.
   - El coste es un poco de JavaScript y que, si la página tarda en cargar, se puede ver un instante en claro antes de pasar a oscuro.
   - Descarté dejar solo la media query: es cero JavaScript, pero quien tiene el sistema en claro no podría ver la página en oscuro, y la rúbrica pide `dark:` con criterio.
2. **La curva del día con Grid y la altura de cada barra en `style`.**
   - Cada barra mide su aforo (`style={{ height: "94%" }}`). Es un dato que cambia por hora, no un estilo de diseño, y Tailwind solo genera las clases que encuentra escritas en el código: algo como `` h-[${aforo}%] `` no se generaría nunca. Por la misma razón, en `aforo.js` cada luz lleva sus clases escritas enteras (`bg-verde`, `bg-ambar`, `bg-rojo`).
   - Elegí Grid (`grid-cols-17`) porque las 17 horas tienen que ocupar el mismo ancho y alinear sus etiquetas debajo. En móvil se esconden las etiquetas de las horas pares con `invisible sm:visible`: así no se pisan y la columna no se mueve.
   - Descarté escribir 17 clases fijas como `h-[94%]`: serían 17 valores arbitrarios repetidos a mano y se desincronizarían de los datos. También descarté Flex: con `flex-1` las barras quedarían igual, pero Grid deja más clara la idea de «una columna por hora».
