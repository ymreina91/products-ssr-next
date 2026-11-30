# Ficha de producto con SSR · Next.js

Ejercicio de práctica: una página de detalle de producto en Next.js (App Router) que consume una API pública. Usa la API de productos de [DummyJSON](https://dummyjson.com).

- Ficha de producto renderizada en el servidor, indexable por buscadores.
- Metadatos de SEO por página (título, descripción, URL canónica y Open Graph) y datos estructurados JSON-LD de tipo `Product`.
- Estados de carga (streaming con `Suspense`), error con reintento y producto no encontrado (404).
- Caché de datos con `'use cache'` y timeout en las peticiones.

## Cómo ejecutarlo

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compila la versión de producción
npm start        # sirve la versión compilada
```

Rutas para probar:

| Ruta | Qué muestra |
|---|---|
| `/` | Inicio con enlace a un producto |
| `/products/1` | Ficha de producto |
| `/products/9999` | Producto no encontrado (404) |

## Tecnologías

Next.js (App Router, Cache Components), React, TypeScript y `next/image`.

## Estructura

```text
app/
  page.tsx                  inicio
  products/[id]/
    page.tsx                ficha: metadatos, JSON-LD, Suspense
    error.tsx               error con reintento (Client Component)
    not-found.tsx           producto no encontrado
lib/
  api.ts                    cliente de la API: tipo Product, caché y    timeout
next.config.ts              dominios autorizados para next/image
```

## Decisiones

- **Server Components.** La ficha pide los datos en el servidor y envía HTML ya renderizado, que los buscadores pueden indexar, sin `useEffect` ni estado en el cliente.
- **Caché con `'use cache'` y `cacheLife('minutes')`.** Con Cache Components, `fetch` no se guarda en caché por defecto. La función de datos se cachea por producto durante unos minutos: datos casi frescos sin consultar la API en cada visita, el equivalente moderno de ISR.
- **Streaming con `Suspense`.** El `id` de la URL solo se conoce al llegar la petición. La página arma un `Suspense` de inmediato y el componente que espera `params` y los datos se renderiza dentro, así el contenido provisional se envía enseguida.
- **`params` como promesa.** Desde Next.js 15 se espera con `await` antes de leer el `id`.
- **`null` para "no existe".** Un 404 de la API no es un error del sistema, sino un resultado válido: `getProduct` devuelve `null` y la página llama a `notFound()`. TypeScript obliga a revisar el `null` antes de usar el producto, y el resultado queda en caché. Las excepciones se reservan para fallos reales.
- **Error y no encontrado, separados.** `not-found.tsx` indica que el producto no existe (y le dice a Google que no indexe la página); `error.tsx` cubre fallos temporales con un botón para reintentar. `error.tsx` es Client Component porque funciona como error boundary, y no muestra el mensaje técnico al usuario.
- **SEO técnico.** `generateMetadata` arma título, descripción, URL canónica y Open Graph con los datos del producto. El JSON-LD de tipo `Product` incluye precio y disponibilidad.
- **Rendimiento.** `next/image` con `priority` en la imagen principal para mejorar el LCP, con ancho y alto para evitar saltos de diseño (CLS). Los dominios de las imágenes están autorizados en `next.config.ts`.
- **Timeout.** `AbortSignal.timeout(5000)` evita que la página espere indefinidamente si la API no responde.

## Problemas encontrados durante el desarrollo

- **"Uncached data during prerendering".** Con Cache Components, Next.js no podía generar la página porque `fetch` no estaba en caché. Se resolvió con `'use cache'` y `cacheLife` en la función de datos.
- **"Runtime data during prerendering".** Esperar `params` fuera de un `Suspense` bloqueaba el prerenderizado. Se resolvió separando la página en un componente que arma el `Suspense` y otro que espera los datos.
- **`instanceof` dejaba de funcionar.** Un error personalizado (`NotFoundError`) lanzado dentro de una función con `'use cache'` se serializa y pierde su clase. Se reemplazó por devolver `null` en el 404.

## Próximos pasos

- [ ] Pruebas: unitarias del cliente de API y de componentes con Vitest y Testing Library, y end-to-end con Playwright (ficha, 404 y error).
- [ ] Página de catálogo con búsqueda por `searchParams` (`/products?q=...`).
- [ ] `sitemap.ts` y `robots.ts`.
- [ ] `generateStaticParams` para pregenerar los productos más visitados.
- [ ] Validar las respuestas de la API en tiempo de ejecución con Zod.
- [ ] Medir con Lighthouse y agregarlo al pipeline (Lighthouse CI).

## Cómo usé la IA

Usé Claude como apoyo para entrenar este ejercicio: una guía por pasos con ejemplos de código, que fui escribiendo y adaptando, explicaciones de cada concepto (renderizado en el servidor, caché, Suspense, SEO técnico) y ayuda para entender y corregir los errores.