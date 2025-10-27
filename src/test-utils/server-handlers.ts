import { http, HttpResponse } from 'msw';
import { mockData } from '../../api/data/mockData';

// Handlers para mockear las respuestas de la API
export const handlers = [
  // Handler para la búsqueda de productos
  http.get('/api/items', ({ request }) => {
    const url = new URL(request.url);
    const query = url.searchPa