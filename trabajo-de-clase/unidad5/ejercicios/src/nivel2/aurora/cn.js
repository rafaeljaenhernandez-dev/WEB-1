import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge no conoce nuestros tokens de @theme: hay que registrarlos
// para que sepa que rounded-card choca con rounded-none y font-display con font-sans
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["card"],
      font: ["display"],
    },
  },
});

// clsx junta clases condicionales; twMerge resuelve los conflictos (gana la última)
export function cn(...entradas) {
  return twMerge(clsx(entradas));
}
