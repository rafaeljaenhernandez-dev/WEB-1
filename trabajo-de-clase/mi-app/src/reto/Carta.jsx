// Presentacional: solo props y un evento
export default function Carta({ emoji, bocaArriba, resuelta, onDestapar }) {
  const clases = ["carta", bocaArriba ? "arriba" : "", resuelta ? "resuelta" : ""].join(" ");
  return (
    <button className={clases} onClick={onDestapar} disabled={resuelta} aria-label={bocaArriba ? emoji : "Carta boca abajo"}>
      {bocaArriba ? emoji : "✦"}
    </button>
  );
}
