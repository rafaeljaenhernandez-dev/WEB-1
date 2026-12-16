import { useState } from "react";

// El contador de la U3 con «+3». La función actualizadora (c) => c + 1 usa
// siempre el valor más reciente; con setCuenta(cuenta + 1) tres veces, las
// tres leerían la misma instantánea y solo subiría 1.
export default function Contador({ inicial = 0 }) {
  const [cuenta, setCuenta] = useState(inicial);

  function sumarTres() {
    setCuenta((c) => c + 1);
    setCuenta((c) => c + 1);
    setCuenta((c) => c + 1);
  }

  return (
    <section>
      <h2>Contador</h2>
      <p>Cuenta: {cuenta}</p>
      <button onClick={() => setCuenta((c) => c + 1)}>+1</button>
      <button onClick={sumarTres}>+3</button>
      <button onClick={() => setCuenta(inicial)}>Reiniciar</button>
    </section>
  );
}
