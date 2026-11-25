# Personajes de Rick and Morty

SPA para ver, buscar, crear, editar y borrar personajes. El navegador monta React en `#root`. Los datos quedan en `db.json` y los sirve json-server.

## Qué se puede hacer

- Listar personajes de a 20, buscar por nombre y cambiar de página.
- Abrir el detalle: estado, especie, género, origen, última ubicación y episodios.
- Crear un personaje y editar uno existente.
- Borrar un personaje después de confirmarlo.

## Requisitos

- Node.js 22.12 o posterior
- npm

## Cómo levantarlo

```bash
npm install
```

La interfaz y la API son dos procesos. En una terminal:

```bash
npm run dev
```

Abre http://localhost:5173/.

En otra terminal:

```bash
npm run server
```

json-server lee y escribe `db.json` en http://localhost:3000. Vite reenvía `/api` a ese puerto y le quita el prefijo, así que estas dos URLs devuelven la misma colección:

- http://localhost:3000/characters
- http://localhost:5173/api/characters

Un `POST` a `/characters` no envía `id`: json-server lo genera y lo guarda en `db.json`.

Para volver a cargar los 826 personajes desde la API pública:

```bash
npm run seed
```

Ese comando reemplaza `db.json`.

## Stack

| Uso                | Herramienta                                                     |
| ------------------ | --------------------------------------------------------------- |
| UI                 | React 19, Vite                                                  |
| Lenguaje           | TypeScript con `strict`                                         |
| Componentes        | MUI. Emotion está instalado porque MUI lo usa para los estilos  |
| Formularios        | react-hook-form, validación con Zod y `@hookform/resolvers`     |
| Datos y caché      | TanStack Query. El `QueryClientProvider` está en `src/main.tsx` |
| Persistencia local | json-server 1.0.0-beta, archivo `db.json`                       |
| Lint y formato     | Biome                                                           |
| Tests              | Vitest y Testing Library                                        |

## Scripts

| Comando           | Qué hace                                                  |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | SPA en http://localhost:5173/                             |
| `npm run server`  | API en http://localhost:3000                              |
| `npm run seed`    | Regenera `db.json` con los personajes de la API pública   |
| `npm run lint`    | Revisa formato y reglas con Biome, sin modificar archivos |
| `npm run test:run`| Corre los tests una vez                                   |
| `npm run build`   | Comprueba TypeScript y genera `dist/`                     |
| `npm run preview` | Sirve la carpeta `dist/`                                  |
