import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../security/jwt';

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const h = req.headers.authorization;
  if (!h || !h.startsWith('Bearer ')) return res.status(401).json({ error: 'unauthorized' });
  const token = h.substring(7);
  try {
    const payload = verifyAccessToken(token);
    (req as any).user = payload;
    next();
  } catch {
    res.status(401).json({ error: 'unauthorized' });
  }
};
