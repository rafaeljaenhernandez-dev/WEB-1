import Carta from "./Carta.jsx";
import { estaBocaArriba } from "./logica.js";

export default function Tablero({ estado, columnas, onDestapar }) {
  return (
    <div className="tablero-memoria" style={{ gridTemplateColumns: `repeat(${columnas}, 1fr)` }}>
      {estado.cartas.map((carta) => (
        <Carta
          key={carta.id}
          emoji={carta.emoji}
          resuelta={carta.resuelta}
          bocaArriba={estaBocaArriba(estado, carta)}
          onDestapar={() => onDestapar(carta.id)}
        />
      ))}
    </div>
  );
}
