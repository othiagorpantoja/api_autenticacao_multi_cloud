import { Request, Response, NextFunction } from 'express';

export const requireRoles = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user) return res.status(401).json({ error: 'unauthorized' });
    const has = roles.every(r => Array.isArray(user.roles) && user.roles.includes(r));
    if (!has) return res.status(403).json({ error: 'forbidden' });
    next();
  };
};
