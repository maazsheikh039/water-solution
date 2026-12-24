import crypto from 'node:crypto';

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

function getSigningKey() {
  if (process.env.ADMIN_SESSION_SECRET) {
    return sha256(process.env.ADMIN_SESSION_SECRET);
  }
  return sha256(`paani-alert-session:${process.env.ADMIN_PASSWORD || ''}`);
}

export function isAdminPasswordConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim());
}

export function verifyAdminPassword(candidate) {
  if (!isAdminPasswordConfigured() || typeof candidate !== 'string') {
    return false;
  }
  const expectedDigest = sha256(process.env.ADMIN_PASSWORD);
  const candidateDigest = sha256(candidate);
  return crypto.timingSafeEqual(expectedDigest, candidateDigest);
}

export function createAdminToken() {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', getSigningKey())
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !isAdminPasswordConfigured()) {
    return false;
  }
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningKey())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (decoded.role !== 'admin') return false;
    if (typeof decoded.exp !== 'number' || decoded.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

export function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';

  if (!verifyAdminToken(token)) {
    return res.status(401).json({
      code: 'UNAUTHORIZED',
      error: 'Admin login required.',
    });
  }
  return next();
}
