import type { NextFunction, Request, Response } from 'express';
import { getOrCreateUser } from '../db/repository.ts';
import type { UserRecord } from '../db/schema.ts';
import { verifyAdminToken, type AdminTokenPayload } from '../lib/adminAuth.ts';

export interface AuthRequest extends Request {
  user?: AdminTokenPayload;
  dbUser?: UserRecord;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Sign in required.' });
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const payload = verifyAdminToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired admin session.' });
  }

  try {
    req.user = payload;
    const dbUser = await getOrCreateUser(payload.uid, payload.email, 'Store Owner');
    req.dbUser = dbUser;
    next();
  } catch (error) {
    console.error('Error syncing admin profile in Supabase:', error);
    return res.status(500).json({ error: 'Could not verify admin account.' });
  }
};

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  await requireAuth(req, res, () => {
    if (!req.dbUser || req.dbUser.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Store admin access required.' });
    }
    next();
  });
};
