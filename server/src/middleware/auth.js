import jwt from 'jsonwebtoken';

export function getJwtSecret() {
  return process.env.JWT_SECRET || 'vaishnavi-makeover-luxury-secret-2026';
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || 'vaishnavi-admin';
}

export function signAdminToken() {
  return jwt.sign({ role: 'admin' }, getJwtSecret(), { expiresIn: '7d' });
}

/**
 * Express middleware enforcing Bearer JWT admin authorization.
 */
export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Admin authentication required.' });
  }

  const token = authHeader.slice(7).trim();
  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (decoded?.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions.' });
    }
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid. Please log in again.' });
  }
}
