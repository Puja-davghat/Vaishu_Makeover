import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Router } from 'express';
import multer from 'multer';
import { Service } from '../models/Service.js';
import { GalleryItem } from '../models/GalleryItem.js';
import { isDatabaseConnected } from '../config/db.js';
import { defaultServices, defaultGallery } from '../data/defaults.js';
import { CATEGORIES } from '../data/categories.js';
import { requireAdmin } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../../uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext) ? ext : '.jpg';
    cb(null, `look-${Date.now()}-${Math.round(Math.random() * 1e6)}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (JPG, PNG, WEBP) are allowed.'));
    }
  },
});

const router = Router();

/**
 * GET /api/categories
 * Exposes the single shared CATEGORIES list for both gallery filters and admin forms.
 */
router.get('/categories', (_req, res) => {
  res.json({ data: CATEGORIES });
});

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
 * Supports optional ?category= filter across uploaded and seeded photos.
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
    const items = await GalleryItem.find(query).sort({ createdAt: -1, order: 1 }).lean();
    return res.json({
      data: items,
      source: 'mongodb',
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * POST /api/gallery
 * Admin-only endpoint to upload a portfolio photo via multer.
 */
router.post('/gallery', requireAdmin, upload.single('image'), async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please check your MongoDB connection.',
      });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Please choose an image file to upload.' });
    }

    const { title, category, caption, aspectRatio = 'portrait' } = req.body ?? {};
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Photo title is required.' });
    }
    if (!CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `Category must be one of: ${CATEGORIES.join(', ')}` });
    }

    const created = await GalleryItem.create({
      title: title.trim(),
      category,
      caption: caption?.trim() || `${category} look by Vaishnavi Makeover Artist`,
      imageUrl: `/uploads/${req.file.filename}`,
      aspectRatio: ['tall', 'portrait', 'square'].includes(aspectRatio) ? aspectRatio : 'portrait',
      order: 0,
    });

    return res.status(201).json({
      data: created,
      message: 'Photo uploaded to the gallery!',
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * DELETE /api/gallery/:id
 * Admin-only endpoint to remove a gallery photo.
 */
router.delete('/gallery/:id', requireAdmin, async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please check your MongoDB connection.',
      });
    }

    const deleted = await GalleryItem.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'Gallery photo not found.' });
    }

    if (deleted.imageUrl?.startsWith('/uploads/')) {
      const filename = path.basename(deleted.imageUrl);
      const filePath = path.join(uploadsDir, filename);
      fs.promises.unlink(filePath).catch(() => {});
    }

    return res.json({ data: deleted, message: 'Photo removed from gallery.' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid gallery photo ID.' });
    }
    return next(error);
  }
});

export default router;
