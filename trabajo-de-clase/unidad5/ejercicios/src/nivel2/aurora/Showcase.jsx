import { useState } from "react";
import Boton from "./Boton.jsx";
import Badge from "./Badge.jsx";
import Card from "./Card.jsx";
import Input from "./Input.jsx";

// Escaparate de Aurora UI, como la documentación de una librería
function Seccion({ titulo, children }) {
  return (
    <section className="space-y-4">
      <h2 className="font-display text-xl font-bold text-aurora-700 dark:text-aurora-300">{titulo}</h2>
      {children}
    </section>
  );
}

export default function Showcase() {
  const [cargando, setCargando] = useState(false);

  function simularCarga() {
    setCargando(true);
    setTimeout(() => setCargando(false), 1500);
  }

  return (
    <main className="mx-auto max-w-4xl space-y-10 px-6 py-12">
      <header>
        <h1 className="font-display text-4xl font-extrabold">🧱 Aurora UI</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Botón, Badge, Card e Input con tokens de <code>@theme</code> y <code>cn()</code>.
        </p>
      </header>

      <Seccion titulo="Tokens">
        <div className="flex flex-wrap gap-2">
          <div className="size-12 rounded-lg bg-aurora-50" title="aurora-50" />
          <div className="size-12 rounded-lg bg-aurora-100" title="aurora-100" />
          <div className="size-12 rounded-lg bg-aurora-200" title="aurora-200" />
          <div className="size-12 rounded-lg bg-aurora-300" title="aurora-300" />
          <div className="size-12 rounded-lg bg-aurora-400" title="aurora-400" />
          <div className="size-12 rounded-lg bg-aurora-500" title="aurora-500" />
          <div className="size-12 rounded-lg bg-aurora-600" title="aurora-600" />
          <div className="size-12 rounded-lg bg-aurora-700" title="aurora-700" />
        </div>
      </Seccion>

      <Seccion titulo="Boton">
        <div className="flex flex-wrap items-center gap-3">
          <Boton>Sólido</Boton>
          <Boton variante="contorno">Contorno</Boton>
          <Boton variante="fantasma">Fantasma</Boton>
          <Boton variante="peligro">Borrar</Boton>
          <Boton disabled>Deshabilitado</Boton>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Boton tamano="sm">Pequeño</Boton>
          <Boton tamano="md">Mediano</Boton>
          <Boton tamano="lg">Grande</Boton>
          <Boton cargando={cargando} onClick={simularCarga}>
            {cargando ? "Guardando…" : "Probar carga"}
          </Boton>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* cn() resuelve el conflicto: px-8 sustituye al px-4 de la base y rounded-none al rounded-lg */}
          <Boton className="rounded-none px-8">className sobrescrito</Boton>
        </div>
      </Seccion>

      <Seccion titulo="Badge">
        <div className="flex flex-wrap gap-2">
          <Badge>Aurora</Badge>
          <Badge color="gris">Borrador</Badge>
          <Badge color="verde">Publicado</Badge>
          <Badge color="ambar">En revisión</Badge>
          <Badge color="rojo">Caducado</Badge>
        </div>
      </Seccion>

      <Seccion titulo="Card">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <h3 className="font-display text-lg font-semibold">Card por defecto</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-400">Usa el token rounded-card y su par dark:.</p>
          </Card>
          <Card className="rounded-none bg-aurora-50 dark:bg-aurora-700/20">
            <h3 className="font-display text-lg font-semibold">Card con className</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-400">rounded-none gana a rounded-card gracias a cn().</p>
          </Card>
        </div>
      </Seccion>

      <Seccion titulo="Input">
        <div className="grid gap-4 sm:grid-cols-3">
          <Input etiqueta="Nombre" placeholder="Ada Lovelace" ayuda="Como aparecerá en tu perfil." />
          <Input etiqueta="Email" defaultValue="ada@" error="Ese email está incompleto." />
          <Input etiqueta="Deshabilitado" disabled defaultValue="No editable" />
        </div>
      </Seccion>
    </main>
  );
}
