import { useEffect, useState } from "react";

// Reto: devuelve el valor solo cuando lleva 300 ms sin cambiar
export function useDebounce(valor, espera = 300) {
  const [retrasado, setRetrasado] = useState(valor);
  useEffect(() => {
    const id = setTimeout(() => setRetrasado(valor), espera);
    return () => clearTimeout(id);
  }, [valor, espera]);
  return retrasado;
}
