import { Router, Request, Response } from 'express';
import { generateToken } from '../middleware/auth';

const CORE_URL = process.env.CORE_URL || 'http://localhost:4001';

// Demo users (in production, this would authenticate via Keycloak OIDC)
const DEMO_USERS: Record<string, { password: string; sub: string; roles: string[]; clientId: string }> = {
  'joao@exemplo.pt': { password: 'demo1234', sub: 'CLI001', roles: ['operations'], clientId: 'CLI001' },
  'maria@exemplo.pt': { password: 'demo1234', sub: 'CLI002', roles: ['operations'], clientId: 'CLI002' },
  'pedro@exemplo.pt': { password: 'demo1234', sub: 'CLI003', roles: ['consultation'], clientId: 'CLI003' },
  'admin@bctt.pt': { password: 'admin1234', sub: 'ADMIN', roles: ['backoffice-admin', 'administration'], clientId: undefined as any },
};

export function authRoutes(): Router {
  const router = Router();

  router.post('/login', (req: Request, res: Response) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'VALIDATION_ERROR', message: 'Username and password are required' });
    }

    const user = DEMO_USERS[username];
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid credentials' });
    }

    const token = generateToken({
      sub: user.sub,
      email: username,
      roles: user.roles,
      clientId: user.clientId,
    });

    res.json({
      access_token: token,
      token_type: 'Bearer',
      expires_in: 3600,
      user: {
        sub: user.sub,
        email: username,
        roles: user.roles,
        clientId: user.clientId,
      },
    });
  });

  return router;
}
