import Badge from "./aurora/Badge.jsx";
import Card from "./aurora/Card.jsx";
import { TRANSACCIONES } from "../datos/panel.js";

const ESTADOS = {
  pagada: { color: "verde", texto: "Pagada" },
  pendiente: { color: "ambar", texto: "Pendiente" },
  fallida: { color: "rojo", texto: "Fallida" },
  reembolsada: { color: "gris", texto: "Reembolsada" },
};

export default function TablaTransacciones() {
  return (
    <Card className="overflow-x-auto p-0">
      <h2 className="px-6 pt-5 pb-3 font-display text-lg font-semibold">Últimas transacciones</h2>
      <table className="w-full text-left text-sm">
        <thead className="text-xs tracking-wide text-slate-500 uppercase dark:text-slate-400">
          <tr>
            <th className="px-6 py-2 font-medium">Id</th>
            <th className="px-6 py-2 font-medium">Cliente</th>
            <th className="hidden px-6 py-2 font-medium sm:table-cell">Fecha</th>
            <th className="px-6 py-2 text-right font-medium">Importe</th>
            <th className="px-6 py-2 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-borde-noche">
          {TRANSACCIONES.map((fila) => (
            <tr key={fila.id} className="transition hover:bg-slate-50 dark:hover:bg-noche">
              <td className="px-6 py-3 font-mono text-xs text-slate-500">{fila.id}</td>
              <td className="px-6 py-3 font-medium">{fila.cliente}</td>
              <td className="hidden px-6 py-3 text-slate-500 tabular-nums sm:table-cell">{fila.fecha}</td>
              <td className="px-6 py-3 text-right tabular-nums">{fila.importe}</td>
              <td className="px-6 py-3">
                <Badge color={ESTADOS[fila.estado].color}>{ESTADOS[fila.estado].texto}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
