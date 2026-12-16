export default function Marcador({ movimientos, segundos, record }) {
  return (
    <p className="marcador-memoria">
      Movimientos: <strong>{movimientos}</strong> · Tiempo: <strong>{segundos} s</strong> · Récord:{" "}
      <strong>{record ?? "—"}</strong>
    </p>
  );
}
