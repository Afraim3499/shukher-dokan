import type { NextFunction, Request, Response } from 'express';
import { getOrCreateUser } from '../db/repository.ts';
import type { UserRecord } from '../db/schema.ts';
import { verifyAdminToken, type AdminTokenPayload } from '../lib/adminAuth.ts';

export const ADMIN_COOKIE_NAME = 'sd_admin_session';

export interface AuthRequest extends Request {
  user?: AdminTokenPayload;
  dbUser?: UserRecord;
}

function readCookieToken(req: Request): string | null {
  const raw = req.headers.cookie;
  if (!raw) return null;
  for (const part of raw.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === ADMIN_COOKIE_NAME) {
      return decodeURIComponent(rest.join('=')).trim() || null;
    }
  }
  return null;
}

// Lightweight per-IP brute-force protection for CRM login (6 failures -> 15 min cooldown)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= 6) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function recordLoginFailure(ip: string): void {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + windowMs });
  } else {
    entry.count += 1;
  }
}

export function clearLoginFailures(ip: string): void {
  loginAttempts.delete(ip);
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  const bearerToken =
    authHeader && authHeader.startsWith('Bearer ')
      ? authHeader.slice('Bearer '.length).trim()
      : null;
  const token = readCookieToken(req) || bearerToken;

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: Sign in required.' });
  }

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
