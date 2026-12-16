// Datos del dashboard: todo se pinta con .map()
export const ENLACES = [
  { id: "resumen", icono: "📊", texto: "Resumen" },
  { id: "ventas", icono: "💳", texto: "Ventas" },
  { id: "clientes", icono: "👥", texto: "Clientes" },
  { id: "productos", icono: "📦", texto: "Productos" },
  { id: "informes", icono: "📈", texto: "Informes" },
  { id: "ajustes", icono: "⚙️", texto: "Ajustes" },
];

export const METRICAS = [
  { id: "ingresos", etiqueta: "Ingresos", valor: "48.230 €", variacion: 12.5 },
  { id: "pedidos", etiqueta: "Pedidos", valor: "1.284", variacion: 4.1 },
  { id: "conversion", etiqueta: "Conversión", valor: "3,2 %", variacion: -0.8 },
  { id: "abandono", etiqueta: "Carritos abandonados", valor: "214", variacion: -6.3 },
];

// Alturas como clases completas de la escala: Tailwind tiene que verlas escritas
export const BARRAS = [
  { mes: "Ene", valor: "21 k€", altura: "h-16" },
  { mes: "Feb", valor: "28 k€", altura: "h-24" },
  { mes: "Mar", valor: "25 k€", altura: "h-20" },
  { mes: "Abr", valor: "34 k€", altura: "h-32" },
  { mes: "May", valor: "31 k€", altura: "h-28" },
  { mes: "Jun", valor: "39 k€", altura: "h-36" },
  { mes: "Jul", valor: "44 k€", altura: "h-40" },
  { mes: "Ago", valor: "36 k€", altura: "h-32" },
  { mes: "Sep", valor: "42 k€", altura: "h-40" },
  { mes: "Oct", valor: "47 k€", altura: "h-44" },
  { mes: "Nov", valor: "45 k€", altura: "h-40" },
  { mes: "Dic", valor: "52 k€", altura: "h-48" },
];

export const TRANSACCIONES = [
  { id: "TX-1042", cliente: "Lucía Martín", fecha: "12/12/2026", importe: "129,90 €", estado: "pagada" },
  { id: "TX-1041", cliente: "Marcos Gil", fecha: "12/12/2026", importe: "59,00 €", estado: "pendiente" },
  { id: "TX-1040", cliente: "Nora Díaz", fecha: "11/12/2026", importe: "349,50 €", estado: "pagada" },
  { id: "TX-1039", cliente: "Iván Ruiz", fecha: "11/12/2026", importe: "18,75 €", estado: "fallida" },
  { id: "TX-1038", cliente: "Sara López", fecha: "10/12/2026", importe: "89,99 €", estado: "reembolsada" },
];
