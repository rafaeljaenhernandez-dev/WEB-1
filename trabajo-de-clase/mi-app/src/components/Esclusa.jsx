// 1.2 Estado de la esclusa: ternario para el estado y && para los avisos
export default function Esclusa({ abierta, avisos }) {
  return (
    <article className="esclusa">
      <p>{abierta ? "🟢 Esclusa abierta" : "🔴 Esclusa cerrada"}</p>
      {/* avisos > 0 es un booleano: con avisos = 0 no se pinta ni el párrafo ni un 0 suelto */}
      {avisos > 0 && <p>⚠️ Tienes {avisos} avisos pendientes</p>}
    </article>
  );
}
