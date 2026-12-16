# Cuaderno 6 · Next.js

> **Clase:** 2 y 9 de diciembre de 2026, fecha aproximada según la guía docente y el ritmo de las misiones. Los ejercicios se completaron el 16 de diciembre de 2026.

Ejercicios de clase de la Unidad 6 en un solo proyecto de Next.js 16 (App Router, TypeScript y Tailwind v4). Cada ejercicio vive en su ruta y la portada `/` enlaza a todos.

```bash
npm install
npm run dev      # o npm run build && npm start
```

| Ejercicio | Ruta | Ficheros |
|-----------|------|----------|
| 1.1 El mapa de tu base | `/mision`, `/bitacora` | barra con `<Link>` en `src/app/layout.tsx` |
| 1.2 El ala de laboratorios | `/labs/colores`, `/labs/tipografia` | layout anidado `src/app/labs/layout.tsx` |
| 1.3 El pase de invitado | `/invitado/ada` | `src/app/invitado/[nombre]/page.tsx` (error sin `await` anotado y `Capitalize`) |
| 1.4 La sala de espera | `/archivo` | `page.tsx` lento y `loading.tsx` con esqueleto |
| Misión 1 · Operación Portfolio 🧑‍🚀 | `/portfolio` | `src/app/portfolio/`, `src/lib/proyectos.ts`, `EnlaceActivo.tsx` (única hoja cliente) |
| Misión 2 · El bazar galáctico 🛒 | `/bazar`, `/bazar?q=laptop&orden=precio`, `/bazar/1` | `src/app/bazar/`, `src/lib/bazar.ts`, `OfertaDelDia.tsx` en `<Suspense>` |
| Misión 3 · El libro de visitas 📖 | `/visitas`, `/api/visitas` | Server Action en `src/app/visitas/actions.ts`, Route Handler en `src/app/api/visitas/route.ts` |
| Reto jefe · La Gaceta 🗞️ | `/gaceta`, `/gaceta/1` | `src/app/gaceta/`, `src/lib/gaceta.ts`, `Comentarios.tsx` |

## Notas por ejercicio

- **Caché**: el catálogo del bazar y la ficha usan `revalidate: 3600` (cambian poco); la oferta del día `revalidate: 10` y, con `logging.fetches` en `next.config.ts`, la terminal enseña `(cache hit)` o `(cache skip)`. La portada de La Gaceta usa `revalidate: 60` (ISR): sale de caché y se regenera como mucho una vez por minuto.
- **Libro de visitas**: `curl http://localhost:3000/api/visitas` devuelve el JSON; un `POST` sin `autor` o `mensaje` responde 400. La Server Action sirve para los formularios de la propia app y el Route Handler para quien llama desde fuera (curl, otra app).
- **Frontera servidor/cliente**: solo llevan `'use client'` `EnlaceActivo.tsx` (usa `usePathname`), `FormularioVisita.tsx` y `Comentarios.tsx` (usan `useActionState` y `useFormStatus`). Todo lo demás son Server Components.

## La Gaceta en producción

El reto pide desplegarla en Vercel. Para hacerlo: importar el repositorio en Vercel con *Root Directory* `trabajo-de-clase/unidad6/cuaderno6`; cada `git push` a `master` desplegará. **URL pública: pendiente de desplegar.**

Limitación conocida: los comentarios se guardan en memoria (un `Map` en `globalThis`). En Vercel cada petición puede ir a una instancia serverless distinta, así que los comentarios pueden desaparecer entre peticiones o tras un despliegue. Para que duren haría falta una base de datos.

## Uso de IA

Hecho con Claude Code a partir de las diapositivas de la unidad. Se comprobó con `npm run build`, ESLint, `curl` (estados 200/404, títulos de cada página, API del libro) y en el navegador (formularios del libro de visitas y de comentarios, con sus errores y el estado pendiente).
