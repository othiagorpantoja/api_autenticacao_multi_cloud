import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { requireRoles } from '../middleware/rbac';

const router = Router();

router.get('/me', authenticate, (req, res) => {
  res.json({ user: (req as any).user });
});

router.get('/admin', authenticate, requireRoles(['admin']), (req, res) => {
  res.json({ ok: true });
});

export default router;
