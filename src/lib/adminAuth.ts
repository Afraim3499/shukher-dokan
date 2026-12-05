import crypto from 'crypto';

export interface AdminTokenPayload {
  uid: string;
  email: string;
  role: 'admin';
  exp: number;
}

function getSigningSecret(): string {
  const secret = process.env.ADMIN_AUTH_SECRET || process.env.DATABASE_URL;
  if (!secret) {
    throw new Error('ADMIN_AUTH_SECRET is not configured in environment.');
  }
  return crypto.createHash('sha256').update(`shukher-dokan-crm::${secret}`).digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(emailInput: string, passwordInput: string): boolean {
  const expectedEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD || '';
  if (!expectedEmail || !expectedPassword) {
    return false;
  }
  const normalizedEmail = emailInput.trim().toLowerCase();
  return safeEqual(normalizedEmail, expectedEmail) && safeEqual(passwordInput, expectedPassword);
}

export function issueAdminToken(email: string, ttlSeconds = 60 * 60 * 24 * 7): string {
  const payload: AdminTokenPayload = {
    uid: 'owner-admin',
    email: email.trim().toLowerCase(),
    role: 'admin',
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, providedSig] = parts;
    const expectedSig = crypto
      .createHmac('sha256', getSigningSecret())
      .update(encoded)
      .digest('base64url');
    if (!safeEqual(providedSig, expectedSig)) return null;

    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as AdminTokenPayload;
    if (!payload?.email || payload.role !== 'admin') return null;
    if (typeof payload.exp !== 'number' || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
