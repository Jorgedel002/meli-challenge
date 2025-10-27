# Documento de Estrategia de Testing - MercadoLibre Challenge

## 1. Resumen Ejecutivo

Este documento define la estrategia integral de testing para el proyecto MercadoLibre Challenge, estableciendo los estándares, herramientas y metodologías necesarias para garantizar la calidad del código y la funcionalidad de la aplicación.

**Objetivos principales:**

* Asegurar que todas las funcionalidades cumplan con los requerimientos especificados

* Mantener un código confiable y libre de regresiones

* Facilitar el mantenimiento y escalabilidad del proyecto

* Establecer un pipeline de CI/CD robusto

## 2. Alcance del Testing

### 2.1 Componentes a Testear

**Frontend (React + TypeScript):**

* ✅ Componentes de UI (Header, ProductList, ProductDetail, Breadcrumbs)

* ✅ Páginas principales (Home, SearchResultsPage, ProductDetailPage)

* ✅ Hooks personalizados (useTheme)

* ✅ Utilidades compartidas (utils, types)

* ✅ Integración con API endpoints

**Backend (Express + TypeScript):**

* ✅ Endpoints de API (/api/items, /api/items/:id)

* ✅ Lógica de búsqueda y filtrado

* ✅ Manejo de errores y validaciones

* ✅ Transformación de datos (mockData)

**Integración:**

* ✅ Flujo completo de búsqueda

* ✅ Navegación entre páginas

* ✅ Manejo de estados de carga

* ✅ Gestión de errores de red

## 3. Tipos de Testing

### 3.1 Unit Testing (70% del esfuerzo)

**Herramientas:** Vitest + React Testing Library + @testing-library/jest-dom

**Componentes prioritarios:**

```
src/
├── shared/components/
│   ├── Header/__tests__/Header.test.tsx
│   └── Breadcrumbs/__tests__/Breadcrumbs.test.tsx
├── features/
│   ├── search/pages/Home/__tests__/Home.test.tsx
│   ├── search/pages/SearchResultsPage/__tests__/SearchResultsPage.test.tsx
│   ├── product/components/ProductList/__tests__/ProductList.test.tsx
│   ├── product/components/ProductDetail/__tests__/ProductDetail.test.tsx
│   └── product/pages/ProductDetailPage/__tests__/ProductDetailPage.test.tsx
└── shared/hooks/__tests__/useTheme.test.ts
```

**Criterios de testing:**

* Renderizado correcto de componentes

* Manejo de props y estados

* Eventos de usuario (clicks, formularios)

* Condicionales de renderizado (loading, error states)

* Integración con React Router

### 3.2 Integration Testing (20% del esfuerzo)

**Herramientas:** Vitest + Supertest + MSW (Mock Service Worker)

**Endpoints a testear:**

```
api/__tests__/
├── routes/
│   └── items.test.ts
└── integration/
    ├── search-flow.test.ts
    └── product-detail-flow.test.ts
```

**Escenarios de integración:**

* Búsqueda de productos con diferentes términos

* Filtrado por categorías

* Obtención de detalles de producto

* Manejo de productos no encontrados

* Validación de parámetros de entrada

### 3.3 End-to-End Testing (10% del esfuerzo)

**Herramientas:** Cypress

**Flujos críticos:**

```
cypress/e2e/
├── search-workflow.cy.ts
├── product-detail-workflow.cy.ts
└── navigation-workflow.cy.ts
```

**Escenarios E2E:**

1. **Flujo de búsqueda completo:**

   * Acceder a página principal

   * Realizar búsqueda

   * Verificar resultados

   * Navegar a detalle de producto

2. **Navegación y breadcrumbs:**

   * Verificar navegación por categorías

   * Validar breadcrumbs funcionales

   * Comprobar URLs correctas

3. **Responsive y accesibilidad:**

   * Testing en diferentes viewports

   * Navegación por teclado

   * Lectores de pantalla

## 4. Herramientas y Configuración

### 4.1 Stack de Testing

```json
{
  "dependencies": {
    "vitest": "^2.0.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/jest-dom": "^6.0.0",
    "@testing-library/user-event": "^14.0.0",
    "msw": "^2.0.0",
    "supertest": "^7.0.0",
    "cypress": "^13.0.0"
  }
}
```

### 4.2 Configuración de Vitest

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test-utils/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test-utils/',
        '**/*.d.ts',
        '**/*.config.*'
      ]
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
```

### 4.3 Setup de Testing

```typescript
// src/test-utils/setup.ts
import '@testing-library/jest-dom'
import { server } from './mocks/server'

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

## 5. Estrategias de Mocking

### 5.1 API Mocking con MSW

```typescript
// src/test-utils/mocks/handlers.ts
import { http, HttpResponse } from 'msw'
import { mockProducts } from '../../../api/data/mockData'

export const handlers = [
  http.get('/api/items', ({ request }) => {
    const url = new URL(request.url)
    const query = url.searchParams.get('q')
    
    if (!query) {
      return HttpResponse.json({ error: 'Query required' }, { status: 400 })
    }
    
    const filteredProducts = mockProducts.filter(product =>
      product.title.toLowerCase().includes(query.toLowerCase())
    )
    
    return HttpResponse.json({
      author: { name: "Juan", lastname: "Pérez" },
      categories: ["Tecnología"],
      items: filteredProducts.slice(0, 4)
    })
  }),
  
  http.get('/api/items/:id', ({ params }) => {
    const product = mockProducts.find(p => p.id === params.id)
    
    if (!product) {
      return HttpResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    
    return HttpResponse.json({
      author: { name: "Juan", lastname: "Pérez" },
      item: product
    })
  })
]
```

### 5.2 Component Mocking

```typescript
// src/__mocks__/react-router-dom.ts
export const useNavigate = vi.fn()
export const useParams = vi.fn()
export const useSearchParams = vi.fn()
export const BrowserRouter = ({ children }: { children: React.ReactNode }) => children
```

## 6. Casos de Prueba Específicos

### 6.1 Header Component

```typescript
// src/shared/components/Header/__tests__/Header.test.tsx
describe('Header Component', () => {
  it('should render MercadoLibre logo', () => {
    render(<Header onSearch={vi.fn()} />)
    expect(screen.getByAltText('MercadoLibre')).toBeInTheDocument()
  })
  
  it('should call onSearch when form is submitted', async () => {
    const mockOnSearch = vi.fn()
    render(<Header onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText(/buscar productos/i)
    const button = screen.getByRole('button', { name: /buscar/i })
    
    await user.type(input, 'iPhone')
    await user.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('iPhone')
  })
  
  it('should navigate to home when logo is clicked', async () => {
    const mockNavigate = vi.fn()
    useNavigate.mockReturnValue(mockNavigate)
    
    render(<Header onSearch={vi.fn()} />)
    
    await user.click(screen.getByAltText('MercadoLibre'))
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })
})
```

### 6.2 ProductList Component

```typescript
// src/features/product/components/ProductList/__tests__/ProductList.test.tsx
describe('ProductList Component', () => {
  it('should show skeleton loader when loading', () => {
    render(<ProductList products={[]} loading={true} />)
    expect(screen.getAllByTestId('product-skeleton')).toHaveLength(6)
  })
  
  it('should render products when loaded', () => {
    const mockProducts = [
      { id: '1', title: 'iPhone 13', price: { amount: 800000, currency: 'ARS' } }
    ]
    
    render(<ProductList products={mockProducts} loading={false} />)
    expect(screen.getByText('iPhone 13')).toBeInTheDocument()
    expect(screen.getByText('$ 800.000')).toBeInTheDocument()
  })
  
  it('should navigate to product detail on click', async () => {
    const mockNavigate = vi.fn()
    useNavigate.mockReturnValue(mockNavigate)
    
    const mockProducts = [
      { id: 'MLA123', title: 'iPhone 13' }
    ]
    
    render(<ProductList products={mockProducts} loading={false} />)
    
    await user.click(screen.getByText('iPhone 13'))
    expect(mockNavigate).toHaveBeenCalledWith('/items/MLA123')
  })
})
```

### 6.3 API Integration Tests

```typescript
// api/__tests__/routes/items.test.ts
describe('Items API', () => {
  it('should return filtered products for search query', async () => {
    const response = await request(app)
      .get('/api/items?q=iPhone')
      .expect(200)
    
    expect(response.body).toHaveProperty('author')
    expect(response.body).toHaveProperty('categories')
    expect(response.body).toHaveProperty('items')
    expect(response.body.items).toHaveLength(1)
    expect(response.body.items[0].title).toContain('iPhone')
  })
  
  it('should return 400 for missing query parameter', async () => {
    await request(app)
      .get('/api/items')
      .expect(400)
  })
  
  it('should return product detail by id', async () => {
    const response = await request(app)
      .get('/api/items/MLA111222')
      .expect(200)
    
    expect(response.body).toHaveProperty('author')
    expect(response.body).toHaveProperty('item')
    expect(response.body.item.id).toBe('MLA111222')
  })
  
  it('should return 404 for non-existent product', async () => {
    await request(app)
      .get('/api/items/INVALID_ID')
      .expect(404)
  })
})
```

## 7. Métricas y Cobertura

### 7.1 Objetivos de Cobertura

* **Cobertura general:** Mínimo 80%

* **Componentes críticos:** Mínimo 90%

* **Funciones utilitarias:** 100%

* **API endpoints:** Mínimo 85%

### 7.2 Métricas de Calidad

```bash
# Comandos de testing
npm run test              # Ejecutar todos los tests
npm run test:coverage     # Generar reporte de cobertura
npm run test:watch        # Modo watch para desarrollo
npm run test:ui           # Interfaz visual de Vitest
npm run cypress:open      # Abrir Cypress para E2E
```

### 7.3 Reportes

* **Cobertura:** HTML report en `coverage/index.html`

* **Resultados:** JSON output para CI/CD

* **E2E:** Screenshots y videos en `cypress/screenshots/`

## 8. Pipeline de CI/CD

### 8.1 GitHub Actions Workflow

```yaml
# .github/workflows/test.yml
name: Testing Pipeline

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run lint
      - run: npm run test:coverage
      - run: npm run build
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          file: ./coverage/lcov.info
```

### 8.2 Pre-commit Hooks

```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "npm run test:related"
    ]
  }
}
```

## 9. Mejores Prácticas

### 9.1 Principios de Testing

1. **AAA Pattern:** Arrange, Act, Assert
2. **Test Isolation:** Cada test debe ser independiente
3. **Descriptive Names:** Nombres claros y específicos
4. **Single Responsibility:** Un concepto por test
5. **Fast Execution:** Tests rápidos y eficientes

### 9.2 Convenciones de Naming

```typescript
// Estructura de describe/it
describe('ComponentName', () => {
  describe('when condition', () => {
    it('should expected behavior', () => {
      // test implementation
    })
  })
})

// Ejemplo específico
describe('Header', () => {
  describe('when user submits search form', () => {
    it('should call onSearch with input value', () => {
      // test implementation
    })
  })
})
```

### 9.3 Data Test IDs

```typescript
// Usar data-testid para elementos complejos
<button data-testid="search-button">Buscar</button>
<div data-testid="product-skeleton">Loading...</div>

// En tests
screen.getByTestId('search-button')
screen.getAllByTestId('product-skeleton')
```

## 10. Roadmap de Implementación

### Fase 1: Setup Inicial (Semana 1)

* ✅ Configurar Vitest y React Testing Library

* ✅ Crear estructura de carpetas de testing

* ✅ Implementar test-utils y mocks básicos

* ✅ Configurar MSW para API mocking

### Fase 2: Unit Tests Críticos (Semana 2)

* ✅ Tests para Header component

* ✅ Tests para ProductList component

* ✅ Tests para ProductDetail component

* ✅ Tests para páginas principales

### Fase 3: Integration Tests (Semana 3)

* ✅ Tests de API endpoints

* ✅ Tests de flujos de búsqueda

* ✅ Tests de navegación entre páginas

* ✅ Manejo de estados de error

### Fase 4: E2E y Optimización (Semana 4)

* ✅ Configurar Cypress

* ✅ Implementar flujos E2E críticos

* ✅ Optimizar performance de tests

* ✅ Configurar CI/CD pipeline

## 11. Conclusión

Esta estrategia de testing asegura que el proyecto MercadoLibre Challenge mantenga altos estándares de calidad, facilite el mantenimiento del código y proporcione confianza en los despliegues. La implementación gradual permite adoptar las mejores prácticas sin impactar el desarrollo activo.

**Beneficios esperados:**

* 🚀 Reducción de bugs en producción

* 🔧 Facilita refactoring seguro

* 📈 Mejora la confianza del equipo

* ⚡ Acelera el ciclo de desarrollo

* 🎯 Garantiza cumplimiento de requerimientos

