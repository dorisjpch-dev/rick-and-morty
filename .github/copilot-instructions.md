# Stack de rick-and-morty

SPA con Vite. El navegador monta React en `#root`. No agregues SSR, Next.js, TanStack Start ni React Server Components.

TypeScript está en `strict`. No escribas `any`.

## UI

Los componentes visibles salen de `@mui/material`. Los estilos van en `sx` o en el theme. Emotion queda como motor de MUI: no lo importes en componentes.

El enrutado de cliente ya es `react-router-dom`. Las rutas nuevas se declaran en `src/routes.ts` y se registran en `src/App.tsx`. `BrowserRouter` ya envuelve la app en `src/main.tsx`.

## Formularios

Cada input usa `Controller` y `useForm` de react-hook-form. La validación es un esquema Zod, conectado con `zodResolver` de `@hookform/resolvers/zod`. Seguí `src/character/ui/CharacterForm.tsx`.

## Datos

Las llamadas HTTP pasan por `fetchApi` en `src/shared/api/http.ts`. Ese helper usa `fetch` contra `/api`. Vite reenvía `/api` a json-server en `http://localhost:3000`.

En componentes, leé y escribí con TanStack Query. Las funciones de API viven en `data/`, las query keys y los hooks en `customHooks/`. El `QueryClient` se crea una sola vez en `src/main.tsx`.

La persistencia local es json-server y `db.json`. Un `POST` no envía `id`; el servidor lo genera y la respuesta lo trae.

## Qué no sumar

No agregues otro cliente HTTP, otra librería de UI, otro validador, otro enrutador ni otro servidor de datos. Para fechas, listas y estado de pantalla usá `Intl`, los métodos de JavaScript y `useState` o `useReducer`.

El lint es Biome: `npm run lint`. Los tests que ya existen son Vitest y Testing Library.
