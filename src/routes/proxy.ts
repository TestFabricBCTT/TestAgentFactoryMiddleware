import { Router } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const CORE_URL = process.env.CORE_URL || 'http://localhost:4001';

export function proxyRoutes(): Router {
  const router = Router();

  // Proxy accounts endpoints to Core
  router.use('/accounts', createProxyMiddleware({
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: { '^/api/v1/accounts': '/api/accounts' },
  }));

  // Proxy movements endpoints to Core
  router.use('/movements', createProxyMiddleware({
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: { '^/api/v1/movements': '/api/movements' },
  }));

  // Proxy transfers to Core
  router.use('/transfers', createProxyMiddleware({
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: { '^/api/v1/transfers': '/api/transfers' },
  }));

  // Proxy clients endpoints to Core
  router.use('/clients', createProxyMiddleware({
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: { '^/api/v1/clients': '/api/clients' },
  }));

  // Proxy term-deposits endpoints to Core
  router.use('/term-deposits', createProxyMiddleware({
    target: CORE_URL,
    changeOrigin: true,
    pathRewrite: { '^/api/v1/term-deposits': '/api/term-deposits' },
  }));

  return router;
}
