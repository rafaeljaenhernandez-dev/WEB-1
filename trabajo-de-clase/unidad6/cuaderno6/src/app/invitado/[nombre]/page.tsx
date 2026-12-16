// 1.3 El pase de invitado: ruta dinámica. En Next 15+ params es una Promise.
//
// Sin el await (const { nombre } = params), TypeScript avisa al compilar:
//   TS2339: Property 'nombre' does not exist on type 'Promise<{ nombre: string; }>'.
// Y si se fuerza, nombre llega undefined: params ya no es un objeto plano.

// Reto: primera letra en mayúscula con un tipo de TypeScript (Capitalize)
function capitalizar<T extends string>(texto: T): Capitalize<T> {
  return (texto.charAt(0).toUpperCase() + texto.slice(1)) as Capitalize<T>;
}

export default async function InvitadoPage({ params }: { params: Promise<{ nombre: string }> }) {
  const { nombre } = await params;
  const bonito = capitalizar(decodeURIComponent(nombre));
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">Bienvenida a la base, {bonito} 🛰️</h1>
      <p className="mt-2 text-slate-500">Pase de invitado generado desde la URL /invitado/{nombre}.</p>
    </main>
  );
}
