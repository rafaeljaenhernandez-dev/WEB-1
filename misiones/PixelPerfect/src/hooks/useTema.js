import { useEffect, useState } from "react";

// Tema claro u oscuro. Empieza con lo que el usuario eligió la última vez
// y, si nunca eligió, con la preferencia del sistema (prefers-color-scheme).
function temaInicial() {
  const guardado = localStorage.getItem("aforoya-tema");
  if (guardado === "claro" || guardado === "oscuro") return guardado;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
}

export function useTema() {
  const [tema, setTema] = useState(temaInicial);

  // La variante dark: de index.css mira la clase .dark de <html>.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", tema === "oscuro");
    localStorage.setItem("aforoya-tema", tema);
  }, [tema]);

  const alternar = () => setTema((actual) => (actual === "oscuro" ? "claro" : "oscuro"));

  return { tema, alternar };
}
