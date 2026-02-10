import { Router } from 'express';

const OPENAPI_SPEC = {
  openapi: '3.0.3',
  info: {
    title: 'BCTT Middleware API Gateway',
    version: '1.0.0',
    description: 'API Gateway para o sistema bancário BCTT. Proxia requests para o Core API.',
  },
  servers: [
    { url: 'http://api.DCsCreatedbyAI.pt', description: 'Nginx reverse proxy' },
    { url: 'http://localhost:4010', description: 'Local development' },
  ],
  paths: {
    '/api/v1/auth/login': {
      post: {
        summary: 'Autenticar utilizador',
        tags: ['Auth'],
        requestBody: {
          content: { 'application/json': { schema: { type: 'object', properties: { username: { type: 'string' }, password: { type: 'string' } }, required: ['username', 'password'] } } },
        },
        responses: { '200': { description: 'Login successful' }, '401': { description: 'Invalid credentials' } },
      },
    },
    '/api/v1/accounts': {
      get: { summary: 'Listar contas', tags: ['Accounts'], parameters: [{ name: 'clientId', in: 'query', schema: { type: 'string' } }], responses: { '200': { description: 'List of accounts' } } },
    },
    '/api/v1/accounts/{id}/movements': {
      get: { summary: 'Listar movimentos de conta', tags: ['Movements'], parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'List of movements' } } },
    },
    '/api/v1/transfers': {
      post: { summary: 'Criar transferência', tags: ['Transfers'], responses: { '201': { description: 'Transfer created' } } },
    },
  },
};

export function openapiRoutes(): Router {
  const router = Router();
  router.get('/openapi.json', (_req, res) => res.json(OPENAPI_SPEC));
  return router;
}
