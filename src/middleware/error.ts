import { Request, Response, NextFunction } from 'express';
import { logger } from '../logging/logger';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error({ err, path: req.path }, 'error');
  res.status(500).json({ error: 'internal_error' });
};
