import { Router } from 'express';
import { createProxyMiddleware, Options } from 'http-proxy-middleware';
import { ClientRequest } from 'http';

const CORE_URL = process.env.CORE_URL || 'http://localhost:4001';

/**
 * Re-stream body that was consumed by express.json().
 * Without this, POST/PUT/PATCH requests hang because the proxy
 * reads an empty stream (body already parsed by Express).
 */
function fixRequestBody(proxyReq: ClientRequest, req: any) {
  if (req.body && Object.keys(req.body).length > 0) {
    const bodyData = JSON.stringify(req.body);
    proxyReq.setHeader('Content-Type', 'application/json');
    proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData));
    proxyReq.write(bodyData);
  }
}

function coreProxy(route: string): Options {
  return {
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/api/${route}` + path,
    on: { proxyReq: fixRequestBody },
  };
}

/**
 * Public proxy for mortgage simulations (no auth required).
 * Simulations are calculators — no user data access.
 */
export function publicMortgageSimulationProxy() {
  return createProxyMiddleware(coreProxy('mortgage/simulations'));
}

export function proxyRoutes(): Router {
  const router = Router();

  // Rotas existentes
  router.use('/accounts', createProxyMiddleware(coreProxy('accounts')));
  router.use('/movements', createProxyMiddleware(coreProxy('movements')));
  router.use('/transfers', createProxyMiddleware(coreProxy('transfers')));
  router.use('/clients', createProxyMiddleware(coreProxy('clients')));
  router.use('/term-deposits', createProxyMiddleware(coreProxy('term-deposits')));

  // Rotas de mortgage (novas)
  router.use('/mortgage', createProxyMiddleware(coreProxy('mortgage')));

  return router;
}
