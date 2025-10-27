import { Router, Request, Response } from 'express';
import { mockProducts, author } from '../data/mockData.js';
import { SearchResponse, DetailResponse, ProductItem } from '../../shared/types.js';

const router = Router();

// Función para normalizar texto (eliminar acentos y convertir a minúsculas)
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Eliminar acentos
    .trim();
}

// GET /api/items?q=:query - Búsqueda de productos
router.get('/', (req: Request, res: Response) => {
  try {
    const query = req.query.q as string;
    
    if (!query) {
      return res.status(400).json({ error: 'Query parameter "q" is required' });
    }

    // Filtrar productos por título o categorías
    const normalizedQuery = normalizeText(query);
    
    const filteredProducts = mockProducts
      .filter(product => 
        normalizeText(product.title).includes(normalizedQuery) ||
        product.categories.some(category => 
          normalizeText(category).includes(normalizedQuery)
        )
      );

    // Obtener categorías únicas de los productos filtrados
    const categories = Array.from(
      new Set(
        filteredProducts.flatMap(product => product.categories)
      )
    );

    // Convertir a ProductItem (sin sold_quantity y description)
    const items: ProductItem[] = filteredProducts.map(product => ({
      id: product.id,
      title: product.title,
      price: product.price,
      picture: product.picture,
      condition: product.condition,
      free_shipping: product.free_shipping
    }));

    const response: SearchResponse = {
      author,
      categories,
      items
    };

    res.json(response);
  } catch (error) {
    console.error('Error in search endpoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/items/:id - Detalle de producto
router.get('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const product = mockProducts.find(p => p.id === id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const response: DetailResponse = {
      author,
      categories: product.categories,
      item: {
        id: product.id,
        title: product.title,
        price: product.price,
        picture: product.picture,
        pictures: product.pictures,
        condition: product.condition,
        free_shipping: product.free_shipping,
        sold_quantity: product.sold_quantity,
        description: product.description
      }
    };

    res.json(response);
  } catch (error) {
    console.error('Error in detail endpoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;