import { Router } from 'express';
import { getAdminPassword, requireAdmin, signAdminToken } from '../middleware/auth.js';
import { getSiteSettings, Settings } from '../models/Settings.js';
import { isDatabaseConnected } from '../config/db.js';

const router = Router();

/**
 * POST /api/admin/login
 * Authenticates admin password and issues a signed JWT.
 */
router.post('/admin/login', (req, res) => {
  const { password } = req.body ?? {};
  if (!password || password !== getAdminPassword()) {
    return res.status(401).json({ error: 'Incorrect admin password.' });
  }

  const token = signAdminToken();
  return res.json({
    token,
    message: 'Welcome back, Vaishnavi!',
  });
});

/**
 * GET /api/admin/verify
 * Checks whether the current Bearer JWT is valid.
 */
router.get('/admin/verify', requireAdmin, (_req, res) => {
  return res.json({ authenticated: true });
});

/**
 * GET /api/settings
 * Public endpoint returning gallery display settings stored in MongoDB.
 */
router.get('/settings', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json({
        data: { openPostsOnInstagram: false },
        source: 'fallback',
      });
    }
    const settings = await getSiteSettings();
    return res.json({
      data: { openPostsOnInstagram: Boolean(settings.openPostsOnInstagram) },
      source: 'mongodb',
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * PUT /api/settings
 * Admin-only endpoint to update site settings in MongoDB.
 */
router.put('/settings', requireAdmin, async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please check your MongoDB connection.',
      });
    }

    const openPostsOnInstagram = Boolean(req.body?.openPostsOnInstagram);
    const updated = await Settings.findOneAndUpdate(
      { key: 'site_settings' },
      { $set: { openPostsOnInstagram } },
      { new: true, upsert: true }
    ).lean();

    return res.json({
      data: { openPostsOnInstagram: Boolean(updated.openPostsOnInstagram) },
      message: `Setting updated: "Open posts on Instagram" is now ${
        updated.openPostsOnInstagram ? 'ON' : 'OFF'
      }.`,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
