import { Router } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { ClientRequest } from 'http';

const CORE_URL = process.env.CORE_URL || 'http://localhost:4001';

/**
 * Re-stream body para requests proxy
 */
function fixRequestBody(proxyReq: ClientRequest, req: any) {
  if (req.body && Object.keys(req.body).length > 0) {
    const bodyData = JSON.stringify(req.body);
    proxyReq.setHeader('Content-Type', 'application/json');
    proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData));
    proxyReq.write(bodyData);
  }
}

/**
 * Proxy para operações de backoffice (porta 4011)
 * Redireciona para http://localhost:4001/api/mortgage-backoffice
 */
export function mortgageBackofficeProxyRoutes(): Router {
  const router = Router();

  router.use('/', createProxyMiddleware({
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: (path) => '/api/mortgage-backoffice' + path,
    on: { proxyReq: fixRequestBody },
    logLevel: 'debug'
  }));

  return router;
}
