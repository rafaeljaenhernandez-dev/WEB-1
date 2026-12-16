import { useEffect, useState } from "react";

const CLAVE = "pulseboard-tema";

export function useTema() {
  const [oscuro, setOscuro] = useState(() => localStorage.getItem(CLAVE) === "oscuro");

  // La clase .dark vive en <html>, fuera de React: se sincroniza en un efecto
  useEffect(() => {
    document.documentElement.classList.toggle("dark", oscuro);
    localStorage.setItem(CLAVE, oscuro ? "oscuro" : "claro");
  }, [oscuro]);

  return { oscuro, alternar: () => setOscuro((actual) => !actual) };
}
