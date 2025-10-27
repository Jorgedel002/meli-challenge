# Documento de Arquitectura Técnica - MercadoLibre Challenge

## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Express Backend Server]
    C --> D[Mock Data Layer]
    
    subgraph "Frontend Layer"
        B
        E[React Router]
        F[TypeScript Types]
        G[Sass Styles]
    end
    
    subgraph "Backend Layer"
        C
        H[API Routes]
        I[Mock Controllers]
    end
    
    subgraph "Data Layer"
        D
        J[Products Mock]
        K[Categories Mock]
    end
    
    subgraph "Testing Layer"
        L[Jest Unit Tests]
        M[React Testing Library]
        N[Cypress E2E Tests]
    end
```

## 2. Technology Description

- **Frontend**: React@18 + TypeScript@5 + Sass@1.69 + React Router@6 + Vite@5
- **Backend**: Express@4 + Node.js@20 + TypeScript@5
- **Testing**: Jest@29 + React Testing Library@14 + Cypress@13
- **Build Tools**: Vite (frontend), ts-node (backend)

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | Página principal con campo de búsqueda |
| /items | Página de resultados de búsqueda con parámetro ?search= |
| /items/:id | Página de detalle de producto específico |

## 4. API Definitions

### 4.1 Core API

**Búsqueda de productos**
```
GET /api/items?q=:query
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| q | string | true | Término de búsqueda para filtrar productos |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| author | AuthorType | Información del autor de la API |
| categories | string[] | Array de categorías relacionadas con la búsqueda |
| items | ProductItem[] | Array de productos (máximo 4) |

Example Response:
```json
{
  "author": {
    "name": "Juan",
    "lastname": "Pérez"
  },
  "categories": ["Tecnología", "Celulares", "Smartphones"],
  "items": [
    {
      "id": "MLA111222",
      "title": "iPhone 13 128GB",
      "price": {
        "currency": "ARS",
        "amount": 800000,
        "decimals": 0
      },
      "picture": "https://your-cdn.com/images/iphone13.jpg",
      "condition": "new",
      "free_shipping": true
    }
  ]
}
```

**Detalle de producto**
```
GET /api/items/:id
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| id | string | true | Identificador único del producto |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| author | AuthorType | Información del autor de la API |
| item | ProductDetail | Información completa del producto |

Example Response:
```json
{
  "author": {
    "name": "Juan",
    "lastname": "Pérez"
  },
  "item": {
    "id": "MLA111222",
    "title": "iPhone 13 128GB",
    "price": {
      "currency": "ARS",
      "amount": 800000,
      "decimals": 0
    },
    "picture": "https://your-cdn.com/images/iphone13.jpg",
    "condition": "new",
    "free_shipping": true,
    "sold_quantity": 23,
    "description": "El nuevo iPhone 13 con increíble rendimiento y cámara."
  }
}
```

## 5. Server Architecture Diagram

```mermaid
graph TD
    A[Client / Frontend] --> B[Express Router]
    B --> C[API Controllers]
    C --> D[Mock Service Layer]
    D --> E[Mock Data Repository]
    
    subgraph Server
        B
        C
        D
        F[Error Handling Middleware]
        G[CORS Middleware]
    end
    
    subgraph Data
        E
        H[Products Mock Data]
        I[Categories Mock Data]
    end
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    AUTHOR {
        string name
        string lastname
    }
    
    PRODUCT_ITEM {
        string id PK
        string title
        Price price
        string picture
        string condition
        boolean free_shipping
    }
    
    PRODUCT_DETAIL {
        string id PK
        string title
        Price price
        string picture
        string condition
        boolean free_shipping
        number sold_quantity
        string description
    }
    
    PRICE {
        string currency
        number amount
        number decimals
    }
    
    CATEGORY {
        string name
        string path
    }
    
    SEARCH_RESPONSE {
        Author author
        string[] categories
        ProductItem[] items
    }
    
    DETAIL_RESPONSE {
        Author author
        ProductDetail item
    }
```

### 6.2 TypeScript Type Definitions

```typescript
// Tipos principales de la aplicación
export interface Author {
  name: string;
  lastname: string;
}

export interface Price {
  currency: string;
  amount: number;
  decimals: number;
}

export interface ProductItem {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: 'new' | 'used';
  free_shipping: boolean;
}

export interface ProductDetail extends ProductItem {
  sold_quantity: number;
  description: string;
}

export interface SearchResponse {
  author: Author;
  categories: string[];
  items: ProductItem[];
}

export interface DetailResponse {
  author: Author;
  item: ProductDetail;
}

// Mock data structure
export interface MockProduct {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: 'new' | 'used';
  free_shipping: boolean;
  sold_quantity: number;
  description: string;
  categories: string[];
}
```

**Datos iniciales del mock:**
```typescript
const mockProducts: MockProduct[] = [
  {
    id: "MLA111222",
    title: "iPhone 13 128GB",
    price: { currency: "ARS", amount: 800000, decimals: 0 },
    picture: "https://your-cdn.com/images/iphone13.jpg",
    condition: "new",
    free_shipping: true,
    sold_quantity: 23,
    description: "El nuevo iPhone 13 con increíble rendimiento y cámara.",
    categories: ["Tecnología", "Celulares", "Smartphones"]
  },
  {
    id: "MLA333444",
    title: "Samsung Galaxy S22",
    price: { currency: "ARS", amount: 750000, decimals: 0 },
    picture: "https://your-cdn.com/images/galaxy22.jpg",
    condition: "new",
    free_shipping: false,
    sold_quantity: 15,
    description: "Samsung Galaxy S22 con pantalla Dynamic AMOLED 2X.",
    categories: ["Tecnología", "Celulares", "Android"]
  }
];
```