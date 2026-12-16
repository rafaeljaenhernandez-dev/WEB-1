# Reto jefe U5 · PulseBoard 📊

Dashboard tipo Vercel o Stripe hecho solo con Tailwind v4: sidebar, topbar, métricas, gráfico de barras simulado y tabla de transacciones, con modo oscuro y responsive.

```bash
npm install
npm run dev
```

## Qué cubre

- **Sidebar** fija (`hidden lg:flex`) con 6 enlaces y el activo resaltado; **topbar** `sticky top-0` con buscador decorativo, botón de tema y avatar.
- **4 métricas** con signo, flecha y color (la variación no depende solo del color) y `tabular-nums`.
- **Gráfico**: barras `flex items-end gap-2` con alturas de la escala (`h-16`…`h-48`) escritas en los datos; cambian de tono y enseñan el valor con `group-hover`.
- **Tabla** de 5 filas con `divide-y`, hover por fila y `Badge` de estado.
- **Modo oscuro** por clase (`@custom-variant`), guardado en `localStorage`, con fondos, bordes y sombras propios del tema oscuro.
- Cero CSS propio: solo `@import`, `@custom-variant` y un `@theme` con tokens propios (`fondo`, `noche`, `noche-alta`, `borde-noche`, `spacing-sidebar`) más los de Aurora UI.
- Reutiliza `Boton`, `Badge`, `Card` y `cn()` de Aurora UI (Misión 3), copiados a `src/components/aurora/`. Sin valores arbitrarios.

## Uso de IA

Hecho con Claude Code a partir de la diapositiva del reto. Se comprobó con `npm run build`, oxlint y en el navegador: claro y oscuro en escritorio y a 375 px (sin scroll horizontal y con la sidebar oculta).
