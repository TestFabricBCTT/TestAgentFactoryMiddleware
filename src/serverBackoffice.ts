import express from 'express';
import cors from 'cors';
import { backofficeAuthMiddleware } from './middleware/auth';
import { mortgageBackofficeProxyRoutes } from './routes/mortgageBackofficeProxy';

const PORT = process.env.BACKOFFICE_PORT || 4011;

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Logging de acesso
app.use((req, _res, next) => {
  console.log(`[Backoffice] ${req.method} ${req.path}`);
  next();
});

// Health check (sem auth)
app.get('/health', (_req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'mortgage-backoffice-api',
    port: PORT 
  });
});

// Auth middleware para rotas protegidas (valida role 'backoffice')
app.use('/api', backofficeAuthMiddleware);

// Proxy para Core
app.use('/api', mortgageBackofficeProxyRoutes());

app.listen(PORT, () => {
  console.log(`[Backoffice] Server running on http://localhost:${PORT}`);
  console.log(`[Backoffice] Health: http://localhost:${PORT}/health`);
  console.log(`[Backoffice] Auth: Requires JWT with role 'backoffice'`);
});
