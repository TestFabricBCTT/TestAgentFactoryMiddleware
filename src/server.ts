import express from 'express';
import cors from 'cors';
import { authMiddleware } from './middleware/auth';
import { apiRateLimiter, authRateLimiter } from './middleware/rateLimiter';
import { authRoutes } from './routes/auth';
import { proxyRoutes, publicMortgageSimulationProxy } from './routes/proxy';
import { openapiRoutes } from './routes/openapi';

const PORT = 4010;

const app = express();
app.use(cors());
app.use(express.json());

// Health check (no auth)
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'middleware-api-gateway', port: PORT });
});

// OpenAPI spec (no auth)
app.use('/docs', openapiRoutes());

// Auth routes (rate limited, no JWT required)
app.use('/api/v1/auth', authRateLimiter, authRoutes());

// Public API routes (no JWT — calculators/simulators)
app.use('/api/v1/mortgage/simulations', apiRateLimiter, publicMortgageSimulationProxy());

// Protected API routes
app.use('/api/v1', apiRateLimiter, authMiddleware, proxyRoutes());

// Error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Middleware] Error:', err.message);
  res.status(500).json({ error: 'INTERNAL_ERROR', message: 'An unexpected error occurred' });
});

app.listen(PORT, () => {
  console.log(`[Middleware] API Gateway running on http://localhost:${PORT}`);
  console.log(`[Middleware] API Docs: http://localhost:${PORT}/docs/openapi.json`);
  console.log(`[Middleware] Health: http://localhost:${PORT}/health`);
});
