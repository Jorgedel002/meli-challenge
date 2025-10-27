# MercadoLibre Challenge

Proyecto React + TypeScript + Vite con API Express mock y pruebas (Jest/Cypress).

## Requisitos
- Node.js 18+ (probado con Node 23)
- Gestor de paquetes: `npm` o `pnpm`

## Instalación
```bash
npm install
# o
pnpm install
```

## Ejecutar en desarrollo
```bash
npm run dev
```
- Cliente Vite: `http://localhost:5173` (si está ocupado, Vite usa `5174`).
- API Express: `http://localhost:3001`.

### Scripts clave
- `npm run client:dev`: solo cliente Vite.
- `npm run server:dev`: solo servidor API (nodemon).
- `npm run build`: compila TypeScript y construye el bundle.
- `npm run preview`: sirve el build localmente.
- `npm run check`: chequeo de tipos.

## Pruebas
### Unit/Integration (Jest)
```bash
npm run test          # ejecutar todo
npm run test:watch    # modo watch
npm run test:coverage # reporte de cobertura
npm run test:unit     # pruebas unitarias
npm run test:integration # pruebas de integración
```

### End-to-End (Cypress)
```bash
npm run test:e2e       # corre headless (requiere cliente en 5173)
npm run test:e2e:open  # abre el runner interactivo
```
Notas:
- El script `test:e2e` espera el cliente en `http://localhost:5173`. Si Vite usa `5174`, libera el `5173` o levanta el cliente explícitamente en ese puerto: `npm run client:dev -- --port 5173`.

## Estructura del proyecto
- `src/App.tsx`: rutas `/, /items, /items/:id` con `React.lazy` + `Suspense` (code splitting).
- `src/features/search/pages`: `Home`, `SearchResultsPage`.
- `src/features/product/pages`: `ProductDetailPage`.
- `api/routes/items.ts`: endpoints mock.
- `cypress/e2e`: flujos E2E de búsqueda y detalle.

## API
- `GET /api/items?q=:query` — búsqueda de productos.
- `GET /api/items/:id` — detalle de producto.

## SEO
- Meta base y Open Graph en `index.html`.
- Metadatos dinámicos con `react-helmet-async` (`title`, `description`, `canonical`) en Home, Resultados y Detalle.

## Performance
- Code splitting de páginas con `React.lazy` y `Suspense`.
- Vite para desarrollo rápido y bundling eficiente.

## Buscador
- Para encontrar los productos en el buscador poner: 'tecnologia'