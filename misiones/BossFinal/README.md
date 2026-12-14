# 🚦 Boss Final · AforoYa en directo

Misión M6 · Boss Final: Next.js, de Web Development I. *«Servidor y cliente, unidos por fin.»*

**En producción (Vercel): https://m6-gilt.vercel.app**

**AforoYa** es nuestro proyecto de Proyectos III: los tornos de un gimnasio cuentan quién entra y quién sale, y los socios ven el aforo en directo con un semáforo (verde, ámbar y rojo) antes de salir de casa. En la M5 hice su landing; en este Boss Final está la app: el barrio con el aforo de cada gimnasio, la ficha en directo de cada uno y **el API propio que reciben los tornos**.

Está hecha con **Next.js 16 (App Router)**, React 19, TypeScript y Tailwind CSS v4, y junta lo de las misiones anteriores: `fetch` y estados de carga y error (M2), componentes, estado y efectos con limpieza (M3), un formulario validado con Zod (M4) y el sistema de diseño en `@theme` con modo oscuro (M5).

## Cómo arrancarla

Necesita Node.js 20 o superior.

```bash
cd misiones/BossFinal
npm install
npm run dev        # http://localhost:3000
npm run test:run   # los 80 tests, una vez
```

`npm run build && npm start` la arranca en modo producción. La versión desplegada está en **https://m6-gilt.vercel.app** (★ bonus de Vercel): cada `git push` a `master` la vuelve a desplegar.

Qué probar:

1. **`/gimnasios`**: el barrio ahora. Filtra por luz con los botones (cambia la URL: `?luz=verde`). Con `?luz=azul` avisa y enseña todos.
2. **`/gimnasios/box-lavapies`**: la ficha. Pulsa **Entra alguien** hasta que se llene: el semáforo pasa a rojo, el número de la barra lateral cambia y, cuando no cabe nadie más, el API responde 409 y el panel lo dice.
3. Con la ficha abierta, manda un paso desde otra terminal y mira cómo el panel lo recoge solo en menos de 5 segundos:
   ```bash
   curl -X POST localhost:3000/api/gimnasios/box-lavapies/torno -H "Content-Type: application/json" -d '{"movimiento":"salida"}'
   ```
4. **`/gimnasios/gym-tetuan`**: sus tornos no responden, así que la ficha falla y sale `error.tsx` con **Reintentar**.
5. **`/gimnasios/no-existe`**: el 404 propio de la sección, con la barra lateral para elegir otro.
6. **`/demo`**: envía el formulario vacío, luego con errores y luego bien. La cuenta de solicitudes de arriba sube.
7. El botón de la luna cambia a oscuro. Al recargar no se ve el parpadeo en claro (era el fallo del modo oscuro de la M5).

> El aforo y las solicitudes viven en la memoria del servidor, como en los ejercicios de la U6: se pierden al reiniciarlo. En Vercel, además, cada instancia tiene su propia memoria, así que la cuenta puede reiniciarse o no coincidir entre dos peticiones (lo avisa el PDF de la U6). La hora que cuenta es la de Madrid: entre las 00:00 y las 07:00 los gimnasios están cerrados y el torno responde 409.

## Rutas y layouts

```
src/app/
├── layout.tsx                 layout raíz: <html lang="es">, cabecera, pie y el script del tema
├── page.tsx                   /            portada (estática)
├── not-found.tsx              404 de toda la app
├── demo/
│   ├── page.tsx               /demo        formulario «Pide una demo»
│   └── acciones.ts            Server Action pedirDemo ('use server')
├── gimnasios/
│   ├── layout.tsx             layout anidado: barra lateral con el barrio (se conserva al navegar)
│   ├── page.tsx               /gimnasios   lista con filtro ?luz= (searchParams)
│   ├── not-found.tsx          404 de un gimnasio que no existe
│   └── [slug]/                ruta dinámica
│       ├── layout.tsx         comprueba que el gimnasio existe antes del streaming (404 de verdad)
│       ├── page.tsx           /gimnasios/box-lavapies   ficha con generateMetadata
│       ├── loading.tsx        esqueleto mientras se lee el aforo
│       └── error.tsx          tornos caídos, con retry
└── api/gimnasios/             el API propio (Route Handlers)
    ├── route.ts               GET /api/gimnasios
    └── [slug]/
        ├── route.ts           GET /api/gimnasios/[slug]
        └── torno/route.ts     POST /api/gimnasios/[slug]/torno
```

El resto del código está en `src/components/` (la interfaz) y `src/lib/` (lógica sin React: el semáforo en `aforo.ts`, el catálogo en `gimnasios.ts`, el «almacén» en memoria en `almacen.ts`, el tiempo en `tiempo.ts` y el esquema Zod en `esquemaDemo.ts`). Los tests van al lado de lo que prueban (`*.test.ts`).

## El API propio

Es lo que usaría el torno de un gimnasio real. Cada respuesta es JSON y los errores llevan `{ "error": "mensaje" }`.

| Método y ruta | Respuesta | Errores |
|---|---|---|
| `GET /api/gimnasios` | 200, aforo de los 6 gimnasios | 400 si `?luz=` no es `verde`, `ambar` o `rojo` |
| `GET /api/gimnasios/[slug]` | 200, ficha y aforo de ahora (lo consulta el panel en vivo) | 404 si no existe · 503 si sus tornos no responden |
| `POST /api/gimnasios/[slug]/torno` con `{ "movimiento": "entrada" \| "salida" }` | **201**, el paso registrado y el aforo nuevo | 400 cuerpo que no es JSON o movimiento inválido · 404 · 409 lleno, vacío o cerrado · 503 |

Cualquier otro método (por ejemplo `POST /api/gimnasios`) responde 405: lo hace Next.js solo, porque ese `route.ts` no lo exporta.

Por qué estos códigos: **201** y no 200 porque el POST crea un paso nuevo; **409 Conflict** cuando la petición está bien hecha pero choca con el estado actual (no se puede entrar en un gimnasio lleno ni salir de uno vacío); **503** cuando el fallo es del servicio y temporal, no de quien pregunta, así que no es un 4xx.

## Servidor y cliente

Todo es Server Component salvo cinco hojas. Cada `'use client'` tiene su motivo:

| Componente | Por qué es de cliente |
|---|---|
| `PanelEnVivo` | `useState` para el aforo que cambia, `useEffect` + `setInterval` para preguntar al API cada 5 s (con limpieza), `onClick` para el torno y `useRouter().refresh()`. Recibe el primer estado ya leído en el servidor, así que el HTML llega pintado y no hay «Cargando…» inicial. |
| `FormularioDemo` | `useActionState` y `useFormStatus`, que son hooks. La validación y el guardado son la Server Action, en el servidor. |
| `EnlaceLateral` | `usePathname` para marcar el gimnasio que estás viendo: el layout no se vuelve a renderizar al navegar, así que no lo puede saber él. |
| `BotonTema` | `onClick` y `localStorage`. No tiene estado: el icono lo elige el CSS con `dark:`. |
| `gimnasios/[slug]/error.tsx` | Next.js obliga: los `error.tsx` son siempre de cliente (necesitan `onClick` para reintentar). |

Lo que cruza la frontera son solo datos: la ficha que recibe `PanelEnVivo` tiene texto, números y `null`, y las funciones (`pasarPorTorno`) se definen dentro del propio componente. El almacén (`lib/almacen.ts`) solo lo importan Server Components y Route Handlers; desde el cliente solo se importan sus **tipos** (`import type`), que desaparecen al compilar.

Piezas como `SemaforoGrande` o `PuntoLuz` no llevan `'use client'` ni hooks: las pinta el servidor en la lista y en la ficha, y el panel en vivo las reutiliza.

## Datos en el servidor

- **El aforo**: los Server Components (`gimnasios/layout.tsx`, `gimnasios/page.tsx`, `[slug]/page.tsx`) hacen `await leerGimnasios()` o `await leerGimnasio(slug)` directamente, sin `useEffect`. Son funciones `async` con un pequeño retardo, como lo sería una consulta a una base de datos, y así se ve `loading.tsx`.
- **El tiempo**: `TiempoAhora` hace `fetch` a Open-Meteo (API pública, sin clave) desde el servidor con `next: { revalidate: 1800 }`: el dato se guarda en la caché 30 minutos (ISR del dato). Va dentro de un `<Suspense>`, así que si Open-Meteo tarda, el resto de la ficha ya se ha pintado. Si falla, la ficha no se cae: dice que ahora no hay tiempo, porque es un dato secundario.
- **Renderizado**: la portada es estática (○ en `npm run build`); `/demo` también, y se regenera con `revalidatePath("/demo")` cuando alguien pide una demo; `/gimnasios` y la ficha se renderizan en cada petición (ƒ) porque leen `searchParams` o un `[slug]` sin `generateStaticParams`.
- **Errores**: slug que no existe → `notFound()` → `not-found.tsx` con **404**. Tornos caídos → `leerGimnasio` lanza `TornosCaidosError` → `error.tsx` con `retry()`. En el API, los mismos casos dan 404 y 503.

## Decisiones

- **Sin `cacheComponents`.** `create-next-app` 16.5 activa `cacheComponents` y `partialPrefetching` en `next.config.ts`. Los quité: el PDF de la U6 dice que los Cache Components están en beta y que basta con las opciones de caché de `fetch`, que son las que usa la app.
- **Sin `export const dynamic = "force-dynamic"`.** Lo tuve en `gimnasios/layout.tsx`, pero según la documentación de Next.js 16 equivale a poner `cache: 'no-store'` en todos los `fetch` de la ruta, así que anulaba el `revalidate` del tiempo. No hacía falta: las rutas ya eran dinámicas.
- **El 404 se comprueba en `[slug]/layout.tsx`.** Con `loading.tsx`, la página va dentro de un `<Suspense>`: cuando llamaba a `notFound()` el streaming ya había empezado y la respuesta salía con **200** (se veía la página de 404, pero el código era 200). El layout se renderiza antes de ese Suspense; ahí se mira el catálogo, que es instantáneo, y el 404 es un 404.
- **`retry` en `error.tsx`.** En Next.js 16.5 es la prop recomendada para reintentar (vuelve a pedir los datos al servidor); el `reset` del PDF sigue existiendo, pero solo vuelve a pintar.
- **El almacén en `globalThis`.** Next.js empaqueta por separado las páginas y los Route Handlers, y cada paquete puede tener su copia del módulo. Con variables del módulo, lo que registra el API podría no verlo la página. Se comprobó que con `globalThis` la página enseña lo mismo que el API.
- **`router.refresh()` tras cada paso por el torno.** La barra lateral es del layout, que no se vuelve a renderizar al navegar; sin esto decía 100 % mientras el panel ya decía 90 %.
- **Modo oscuro sin parpadeo.** Un script con `next/script` y `strategy="beforeInteractive"` pone `.dark` en `<html>` antes de pintar (lo que pedía la nota de la M5).
- **El formulario usa Server Action y el torno Route Handler**: está explicado en la Autopsia.

## Tests (puntos extra U7)

80 tests con **Vitest** y **React Testing Library**, en 7 ficheros (`npm test` en modo watch, `npm run test:run` una vez):

| Fichero | Qué prueba |
|---|---|
| `lib/aforo.test.ts` | El semáforo: los bordes de cada luz (49, 50, 79 y 80 %), redondeo y topes del porcentaje, `RangeError` con 0 plazas, horas frontera (7 y 23), la próxima hora tranquila (de madrugada, la última hora, ninguna en verde), entrar con el gimnasio lleno y salir vacío, y la hora de Madrid en invierno y en verano. |
| `lib/almacen.test.ts` | Llenar Box Lavapiés hasta que dice «lleno» (27 entradas desde 13 personas), vaciarlo, los 5 últimos pasos en orden, que cada gimnasio lleve su cuenta, gimnasio inexistente, tornos caídos y gimnasio cerrado. |
| `api/gimnasios/route.test.ts` | Los GET: 200, filtro por luz, 400, 404 y 503. |
| `api/gimnasios/[slug]/torno/route.test.ts` | El POST del torno con un `Request` real: 201, 400 (no es JSON, movimiento inválido, `null`, un array), 404, 503, 409 al llenarse y 409 de madrugada (reloj falso solo para `Date`). |
| `lib/esquemaDemo.test.ts` | El esquema Zod: límites de 10 y 5000 plazas, decimales, texto, nombre de solo espacios, que devuelva lo escrito cuando hay errores, y el **test de regresión** de abajo. |
| `lib/tiempo.test.ts` | Los códigos del tiempo y `leerTiempoMadrid` con `fetch` simulado (bien y con un 500): nunca se llama a Open-Meteo de verdad. |
| `components/PanelEnVivo.test.tsx` | El panel como lo usa una persona (`getByRole`, `user-event`): el POST al pulsar, el mensaje del 409, la red caída, los botones desactivados con el gimnasio cerrado, la consulta cada 5 s con temporizadores falsos, «Sin conexión» y recuperación, y que al desmontarse deja de preguntar. Se simulan solo las fronteras: `fetch`, el router de Next.js y el reloj. |

**Test de regresión.** Probando el formulario en el navegador, con las plazas vacías salía «AforoYa es para gimnasios de 10 plazas o más»: `z.coerce` convertía `""` en `0`. El test «con las plazas vacías dice que falta el número, no que son pocas» lo reproduce: sin el arreglo de `validarDemo` falla (recibe «10 plazas o más») y con él pasa.

**Que los tests comprueban de verdad.** Además de la regresión, se quitó a propósito el `clearInterval` de la limpieza de `PanelEnVivo`: el test «al salir de la ficha deja de preguntar» se puso en rojo. Se volvió a dejar como estaba.

## Uso de IA

Modo **con agente de código**: **Claude Code** (Claude Opus 5.5) escribió el código por fases, cada una con su commit, y me explicó cada fase. Yo elegí el tema, el modo y los extras.

Mis prompts e instrucciones (tal cual):

- *«que info tienes del enunciado de la m6 de web1»*
- Pegué el enunciado de la M6 de la WebI Arena y escribí: *«ten en cuenta esto y vamos a ello mismo metodo que con las anteriores misiones»*
- A sus preguntas respondí: tema **AforoYa**, modo **como en la M5** (el agente lo hace por fases y me lo explica) y extras **tests con Vitest y Vercel**.
- A mitad cambié de idea sobre Vercel: *«no la despliegues en vercel si no es necesario ni suma muchos puntos»*. Al terminar volví a pedirlo: *«y subemelo a mi vercel»*. La importé yo en vercel.com con el Root Directory `misiones/BossFinal`.

Qué hizo el agente, por fases (cada fila es un commit):

| Fase | Qué se añadió |
|------|---------------|
| 1 | Proyecto con `create-next-app` (TypeScript, ESLint, Tailwind, `src/`, App Router), sin `cacheComponents`; tokens de la M5 en `@theme`; layout raíz, cabecera, pie, tema y portada |
| 2 | Lógica del semáforo, catálogo y almacén en memoria; layout anidado de `/gimnasios` y lista con filtro por `searchParams` |
| 3 | Ruta dinámica `[slug]` con `generateMetadata`, curva del día, tiempo de Open-Meteo en `Suspense`, `loading`, `error` y el 404 |
| 4 | Los tres Route Handlers y el panel en vivo que los consume |
| 5 | `/demo` con Server Action, Zod, `useActionState`, `useFormStatus` y `revalidatePath` |
| 6 | Los 80 tests con Vitest y React Testing Library |
| 7 | Este README y la fila en el README principal |
| 8 | Despliegue en Vercel: ESLint 9, `vercel.json` y la URL de producción en este README |

**Dónde se equivocó el agente y cómo se detectó.** Esto es lo que salió mal por el camino y con qué se vio. Casi todo lo detectaron las comprobaciones que el agente ejecutaba al terminar cada fase (ESLint, `curl`, capturas y tests):

1. **Nombre con mayúsculas.** Creó el proyecto como `BossFinal` y npm lo rechazó (*name can no longer contain capital letters*). Se creó en minúsculas y se renombró la carpeta.
2. **`setState` dentro de un `useEffect`** en el botón del tema. Lo detectó **ESLint** (`react-hooks/set-state-in-effect`). Se rehízo sin estado: el icono lo decide el CSS.
3. **`force-dynamic` anulando la caché del tiempo.** Lo detectó **leyendo la documentación de Next.js 16.5** que trae `node_modules/next/dist/docs/` antes de escribir el `fetch` (el propio proyecto, en `AGENTS.md`, avisa de que esta versión cambia cosas).
4. **Una clase de Tailwind montada en tiempo de ejecución** (`lampara.replace("bg-", "text-")`), que Tailwind no habría generado nunca: el mismo error que la M5 explicaba en su Autopsia. Se vio **revisando el código** antes de compilar; ahora las clases van escritas enteras (`brillo`).
5. **El 404 que salía con 200.** La página de «no existe» se veía bien, pero **`curl` daba 200**. Se buscó en la documentación (streaming + `notFound`) y se arregló con el layout de `[slug]`.
6. **Una función pública que no debía serlo.** Exportó `contarSolicitudes` desde `acciones.ts`, que lleva `'use server'`: cualquier export de ese fichero se puede llamar desde el navegador. Se vio **revisando el código** y se movió a `lib/solicitudes.ts`.
7. **Plazas vacías con el mensaje equivocado.** Se vio **probando el formulario en el navegador**; quedó como test de regresión.
8. **La barra lateral desfasada** (100 % frente a 90 %). Se vio en una **captura de pantalla** de la ficha; se arregló con `router.refresh()`.
9. **Tests de componente sin limpiar** entre ellos: 5 fallaban con *multiple elements found*. RTL solo limpia sola si Vitest tiene `globals: true`; se añadió `cleanup()` en `setupTests.ts`.
10. **Dependencias en conflicto.** Vitest 5 no aceptaba el `@types/node@^20` que deja la plantilla. En vez de forzar la instalación (`--force`) se subió a `^24`, la versión de Node del equipo.
11. **El primer despliegue en Vercel falló** con *No Output Directory named "public" found*: Vercel había tomado el proyecto como sitio estático («Other») y no como Next.js. Se vio en el **log de Vercel**. El agente comprobó antes que el código compilaba en un clon limpio del repositorio (así el fallo no era del código) y lo arregló con un `vercel.json` con `"framework": "nextjs"`. De paso se bajó ESLint a la versión 9, que es la que aceptan los plugins de `eslint-config-next`, para quitar los avisos del log.

Cómo se verificó:

- `npm run build`, `npx tsc --noEmit` y `npx eslint .` pasan sin errores ni avisos. En el build, `/` y `/demo` salen estáticas (○) y `/gimnasios` y la ficha dinámicas (ƒ).
- Con `curl` se probó cada código del API (200, 201, 400, 404, 405, 409 y 503) y que el 409 de «lleno» llega justo al completar las plazas: con 15 personas dentro, las 25 entradas siguientes dieron 201 (40 de 40) y la 26.ª dio 409.
- Con un navegador controlado por script (Playwright con Edge) se hicieron capturas de las 6 páginas a 360, 768 y 1280 px en claro y oscuro: en las 36, sin scroll horizontal. Se pulsaron los botones del torno, se mandaron pasos por `curl` con la ficha abierta (el panel los recogió en la siguiente consulta), se navegó entre fichas con la barra lateral y se envió el formulario vacío, con errores y bien.
- Los únicos errores de consola son los esperados: el 404 de la página que no existe y el error de servidor de Gym Tetuán, que es el que recoge `error.tsx`.
- Los 80 tests pasan, y se comprobó que dos de ellos se ponen en rojo si se rompe lo que prueban (ver Tests).
- En producción (https://m6-gilt.vercel.app) se comprobó con `curl` que las páginas dan 200 y la de un gimnasio inexistente 404, que el API responde 200, 201, 400, 404 y 503 igual que en local y que el tiempo de Open-Meteo llega por streaming.

## Autopsia

1. **El torno es un Route Handler; el formulario de demo, una Server Action.**
   - El torno es un aparato **de fuera** de la app: necesita una URL, un método y códigos de estado que entienda cualquiera (`POST /api/gimnasios/[slug]/torno` → 201 o 409). Eso es un Route Handler, y por eso el panel en vivo lo consume con `fetch` como lo haría el torno.
   - El formulario de demo es una mutación **interna**: solo lo usa nuestra página. Con una Server Action no hay endpoint que mantener, la validación de Zod corre en el servidor y `useActionState` devuelve los errores por campo sin escribir `fetch`.
   - Descarté hacerlo todo con Route Handlers: el formulario necesitaría su propio `fetch`, su estado de «enviando» y su manejo de errores a mano, para nada. También descarté hacer el torno con una Server Action: un torno real no puede llamarla, porque una Server Action no tiene una URL pública estable.
2. **Solo el panel en vivo es cliente, y empieza con los datos del servidor.**
   - La ficha es un Server Component que lee el aforo y se lo pasa a `PanelEnVivo` como `inicial`. El HTML llega completo (bueno para el SEO, junto con `generateMetadata`) y el JavaScript que viaja es solo el del panel.
   - El panel pregunta al API cada 5 s con `setInterval` y lo limpia al desmontarse (hay un test que lo vigila). Lleva `key={ficha.slug}`: al pasar de un gimnasio a otro, el panel se monta de nuevo en vez de quedarse con el `useState` del anterior.
   - Descarté poner `'use client'` a toda la ficha y pedir los datos en un `useEffect`: sería CSR, con un «Cargando…» al entrar, peor SEO y la curva y el tiempo viajando al navegador sin necesidad. También descarté usar `router.refresh()` cada 5 s en vez del API: volvería a renderizar toda la ruta en el servidor (layout, curva, tiempo) solo para cambiar un número.
