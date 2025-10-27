import { setupServer } from 'msw/node';
import { handlers } from './server-handlers';

// Configurar el servidor MSW con los handlers definidos
export const server = setupServer(...handlers);

// Configurar hooks para los tests
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());