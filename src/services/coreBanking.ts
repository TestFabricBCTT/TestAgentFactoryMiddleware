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
 * Serviço Core Banking
 * Proxy direto para o Core API (gestão de contas e movimentos)
 * Usado para desembolsos de crédito habitação
 */
export function coreBankingRoutes(): Router {
  const router = Router();

  // Proxy para accounts (consulta de saldo, débitos)
  router.use('/api/accounts', createProxyMiddleware({
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: (path) => '/api/accounts' + path.replace('/api/accounts', ''),
    on: { proxyReq: fixRequestBody },
  }));

  // Health check local
  router.get('/health', (_req, res) => {
    res.json({ 
      status: 'ok', 
      service: 'core-banking-proxy',
      target: CORE_URL
    });
  });

  return router;
}
