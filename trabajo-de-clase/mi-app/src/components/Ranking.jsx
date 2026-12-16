// 1.3 Ranking de la sala arcade: lista con key estable (el id, no el índice)
export default function Ranking({ jugadores }) {
  return (
    <ol className="ranking">
      {jugadores.map((fila) => (
        <li key={fila.id}>
          {fila.jugador} — {fila.puntos} {fila.puntos > 8000 && "🏅"}
        </li>
      ))}
    </ol>
  );
}
