import { cn } from "./cn.js";

// Reto: indicador de carga con animate-spin
export default function Spinner({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent", className)}
    />
  );
}
