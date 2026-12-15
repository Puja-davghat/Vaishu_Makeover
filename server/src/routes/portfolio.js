import { Router } from 'express';
import { Service } from '../models/Service.js';
import { GalleryItem } from '../models/GalleryItem.js';
import { isDatabaseConnected } from '../config/db.js';
import { defaultServices, defaultGallery } from '../data/defaults.js';

const router = Router();

/**
 * GET /api/services
 * Returns the 5 signature makeover services ordered for display.
 */
router.get('/services', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json({ data: defaultServices, source: 'fallback' });
    }
    const services = await Service.find().sort({ order: 1 }).lean();
    return res.json({
      data: services.length > 0 ? services : defaultServices,
      source: services.length > 0 ? 'mongodb' : 'fallback',
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * GET /api/gallery
 * Supports optional ?category= filter (e.g., Makeup, Mehndi, Saree Draping).
 */
router.get('/gallery', async (req, res, next) => {
  try {
    const { category } = req.query;

    if (!isDatabaseConnected()) {
      const filtered =
        category && category !== 'All'
          ? defaultGallery.filter((item) => item.category === category)
          : defaultGallery;
      return res.json({ data: filtered, source: 'fallback' });
    }

    const query = category && category !== 'All' ? { category } : {};
    const items = await GalleryItem.find(query).sort({ order: 1 }).lean();
    return res.json({
      data: items.length > 0 || (category && category !== 'All') ? items : defaultGallery,
      source: 'mongodb',
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
