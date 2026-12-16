import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { buscarProductos, obtenerProducto, obtenerProductos } from "./servicios.js";
import { useDebounce } from "./useDebounce.js";

// Reto staleTime: durante 60 s los productos se consideran frescos. Un catálogo
// no cambia cada segundo, así que al volver a la pestaña o remontar el listado
// se sirve la caché sin refetch; pasado el minuto, se revalida en segundo plano.
const UN_MINUTO = 60_000;

function Listado({ onElegir, urlRota }) {
  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: urlRota ? ["productos", "roto"] : ["productos"],
    queryFn: urlRota
      ? () => fetch("https://dummyjson.com/no-existe").then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
      : obtenerProductos,
    staleTime: UN_MINUTO,
    retry: urlRota ? false : 3,
  });

  if (isPending) return <p className="suave">Cargando productos…</p>;
  if (isError) return <p className="aviso-error">No se pudo cargar el catálogo: {error.message}</p>;

  return (
    <ul className="lista-productos">
      {isFetching && <li className="suave">Actualizando…</li>}
      {data.map((producto) => (
        <li key={producto.id}>
          <button onClick={() => onElegir(producto.id)}>
            {producto.title} · {producto.price} €
          </button>
        </li>
      ))}
    </ul>
  );
}

function Detalle({ id }) {
  // La queryKey depende del id: al cambiar de producto, cambia la query
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["producto", id],
    queryFn: () => obtenerProducto(id),
    staleTime: UN_MINUTO,
  });

  if (isPending) return <p className="suave">Cargando detalle…</p>;
  if (isError) return <p className="aviso-error">{error.message}</p>;

  return (
    <article>
      <h3>{data.title}</h3>
      <img src={data.thumbnail} alt={data.title} width="160" />
      <p>{data.description}</p>
      <p>
        <strong>{data.price} €</strong> · ⭐ {data.rating} · stock {data.stock}
      </p>
    </article>
  );
}

function Buscador() {
  const [texto, setTexto] = useState("");
  const textoRetrasado = useDebounce(texto.trim());

  // Sin useEffect propio: la key cambia con el texto y Query hace la petición
  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ["productos", "busqueda", textoRetrasado],
    queryFn: () => buscarProductos(textoRetrasado),
    enabled: textoRetrasado.length > 0,
    staleTime: UN_MINUTO,
  });

  return (
    <div>
      <div className="campo">
        <label htmlFor="busqueda">Buscar producto</label>
        <input id="busqueda" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="phone, laptop…" />
      </div>
      {textoRetrasado.length > 0 && isPending && <p className="suave">Buscando…</p>}
      {isError && <p className="aviso-error">{error.message}</p>}
      {data && (
        <ul>
          {isFetching && <li className="suave">Actualizando…</li>}
          {data.length === 0 && <li>Sin resultados para «{textoRetrasado}».</li>}
          {data.map((producto) => (
            <li key={producto.id}>
              {producto.title} · {producto.price} €
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function TiendaLab() {
  const [elegido, setElegido] = useState(null);
  const [doble, setDoble] = useState(false);
  const [urlRota, setUrlRota] = useState(false);

  return (
    <section className="tarjeta">
      <h2>🗺️ TiendaLab</h2>
      <p>
        <label>
          <input type="checkbox" checked={doble} onChange={(e) => setDoble(e.target.checked)} /> Montar el listado dos
          veces (en Network solo sale una petición: dedupe)
        </label>
        <br />
        <label>
          <input type="checkbox" checked={urlRota} onChange={(e) => setUrlRota(e.target.checked)} /> Probar con una
          URL rota
        </label>
      </p>

      <Buscador />

      <div className="tienda">
        <div>
          <h3>Catálogo</h3>
          <Listado onElegir={setElegido} urlRota={urlRota} />
          {doble && <Listado onElegir={setElegido} urlRota={urlRota} />}
        </div>
        <div>{elegido ? <Detalle id={elegido} /> : <p className="suave">Elige un producto para ver el detalle.</p>}</div>
      </div>
    </section>
  );
}
