import { useEffect, useState } from "react";

const CLAVE = "lumen-tema";

// Reto: el tema elegido se guarda en localStorage y se restaura al cargar
function temaInicial() {
  const guardado = localStorage.getItem(CLAVE);
  if (guardado === "claro" || guardado === "oscuro") return guardado;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
}

export function useTema() {
  const [tema, setTema] = useState(temaInicial);

  // Sincroniza la clase .dark de <html> (sistema externo a React) y lo guarda
  useEffect(() => {
    document.documentElement.classList.toggle("dark", tema === "oscuro");
    localStorage.setItem(CLAVE, tema);
  }, [tema]);

  const alternar = () => setTema((actual) => (actual === "oscuro" ? "claro" : "oscuro"));
  return { tema, alternar };
}
