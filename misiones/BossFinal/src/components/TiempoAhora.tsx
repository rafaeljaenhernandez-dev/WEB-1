import { describirTiempo, leerTiempoMadrid, type Tiempo } from "@/lib/tiempo";

const consejos = {
  mas: "Con este tiempo la gente que corre por la calle se mete en el gimnasio: habrá más gente de lo normal.",
  menos: "Con buen tiempo muchos entrenan fuera: suele haber menos gente de lo normal.",
  normal: "Este tiempo no cambia mucho el aforo.",
};

// Server Component async: pide el tiempo a Open-Meteo con fetch en el servidor.
// La ficha lo envuelve en <Suspense>, así que si Open-Meteo tarda, el resto
// de la página ya se ha pintado (streaming).
// Es un dato secundario: si falla, no tumba la ficha con error.tsx, solo se avisa aquí.
export default async function TiempoAhora() {
  let tiempo: Tiempo;
  try {
    tiempo = await leerTiempoMadrid();
  } catch {
    return (
      <p className="text-sm text-tinta-suave dark:text-niebla-suave">
        Ahora mismo no podemos consultar el tiempo. El aforo sigue siendo el real.
      </p>
    );
  }

  const { texto, efecto } = describirTiempo(tiempo.codigo);
  return (
    <div>
      <p className="text-3xl font-bold tabular-nums">
        {tiempo.temperatura} °C · {texto}
      </p>
      <p className="mt-2 text-sm text-tinta-suave dark:text-niebla-suave">{consejos[efecto]}</p>
    </div>
  );
}
