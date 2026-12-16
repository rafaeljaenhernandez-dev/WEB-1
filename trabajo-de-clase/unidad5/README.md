# Unidad 5 · Ejercicios de clase (cuaderno 5)

> **Clase:** 18 y 25 de noviembre de 2026, fecha aproximada según la guía docente y el ritmo de las misiones. Los ejercicios se completaron el 16 de diciembre de 2026.

Ejercicios de las diapositivas de la **Unidad 5: Tailwind CSS**. Los «Ahora tú» y las tres misiones están en una sola app con menú ([ejercicios/](ejercicios/)); el reto jefe es un proyecto aparte.

| Ejercicio | Dónde | Qué hace |
|-----------|-------|----------|
| 1.1 El botón de la captura | [ejercicios/src/nivel1/BotonCaptura.jsx](ejercicios/src/nivel1/BotonCaptura.jsx) | El botón descrito, solo con utilidades: hover, transición y anillo de foco con offset. |
| 1.2 Traductor humano de Tailwind | [ejercicios/src/nivel1/Traductor.jsx](ejercicios/src/nivel1/Traductor.jsx) | El CSS aproximado de cada línea y por qué `md:flex-row` no anula el `gap-2`. |
| Misión 1 · Lumen 💡 | [ejercicios/src/nivel2/lumen/](ejercicios/src/nivel2/lumen/) | Landing responsive con hero, features, precios y modo oscuro por clase; retos de tema guardado y degradado. |
| 1.3 La tarjeta en guerra | [ejercicios/src/nivel1/TarjetaRota.jsx](ejercicios/src/nivel1/TarjetaRota.jsx) | La tarjeta arreglada con cada cambio explicado y quién gana cuando dos utilidades chocan. |
| Misión 2 · DevFolio 🖼️ | [ejercicios/src/nivel2/devfolio/](ejercicios/src/nivel2/devfolio/) | Galería con `group-hover`, rejilla 1/2/3 columnas, foco visible y retos de degradado y filtro. |
| 1.4 Alerta con tres humores | [ejercicios/src/nivel1/Alerta.jsx](ejercicios/src/nivel1/Alerta.jsx) | `<Alerta>` con un objeto de variantes y las clases completas. |
| Misión 3 · Aurora UI 🧱 | [ejercicios/src/nivel2/aurora/](ejercicios/src/nivel2/aurora/) | Tokens en `@theme`, `cn()` con tailwind-merge extendido y `Boton`, `Badge`, `Card`, `Input` y `Spinner` en un Showcase. |
| Reto jefe · PulseBoard 👑 | [reto-jefe-pulseboard/](reto-jefe-pulseboard/) | Dashboard con sidebar, métricas, gráfico, tabla y modo oscuro. Ver su README. |

```bash
cd ejercicios
npm install
npm run dev
```

## Uso de IA

Hechos con Claude Code a partir de las diapositivas de la unidad. Se comprobaron con `npm run build`, oxlint y en el navegador, en claro y en oscuro.
