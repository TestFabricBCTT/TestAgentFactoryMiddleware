import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// For demo purposes, we use a simple JWT validation.
// In production, this would use JWKS from Keycloak.
const JWT_SECRET = process.env.JWT_SECRET || 'demo-secret-agent-factory-2026';

export interface AuthRequest extends Request {
  user?: {
    sub: string;
    email: string;
    roles: string[];
    clientId?: string;
  };
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  // Skip auth for health check and login
  if (req.path === '/health' || req.path === '/api/v1/auth/login') {
    return next();
  }

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Missing or invalid authorization header' });
    return;
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = {
      sub: decoded.sub,
      email: decoded.email,
      roles: decoded.roles || [],
      clientId: decoded.clientId,
    };
    next();
  } catch (err) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid or expired token' });
  }
}

export function generateToken(payload: { sub: string; email: string; roles: string[]; clientId?: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
}

/**
 * Verifica se o utilizador tem uma role específica
 * Usado para validações de permissões (ex: backoffice)
 */
export function hasRole(req: AuthRequest, role: string): boolean {
  return req.user?.roles?.includes(role) || false;
}

/**
 * Middleware para validar role 'backoffice'
 * Usado nas rotas do servidor backoffice (porta 4011)
 */
export function backofficeAuthMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  authMiddleware(req, res, () => {
    if (!hasRole(req, 'backoffice')) {
      res.status(403).json({ error: 'FORBIDDEN', message: 'Backoffice role required' });
      return;
    }
    next();
  });
}
