import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// clsx monta la cadena de clases (también las condicionales) y twMerge
// resuelve los conflictos: si llegan "px-5" y "px-8", se queda la última.
export const cn = (...clases) => twMerge(clsx(clases));
