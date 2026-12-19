import { Router } from 'express';
import { Post, INSTAGRAM_URL_REGEX, normalizeInstagramUrl } from '../models/Post.js';
import { CATEGORIES } from '../data/categories.js';
import { defaultPosts } from '../data/defaults.js';
import { isDatabaseConnected } from '../config/db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

/**
 * GET /api/posts
 * Public endpoint returning saved Instagram posts (newest first), optionally filtered by ?category=.
 */
router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;

    if (!isDatabaseConnected()) {
      const filtered =
        category && category !== 'All'
          ? defaultPosts.filter((item) => item.category === category)
          : defaultPosts;
      return res.json({ data: filtered, source: 'fallback' });
    }

    const query = category && category !== 'All' ? { category } : {};
    const posts = await Post.find(query).sort({ createdAt: -1 }).lean();

    return res.json({ data: posts, source: 'mongodb' });
  } catch (error) {
    return next(error);
  }
});

/**
 * POST /api/posts
 * Admin-only endpoint to add a single Instagram post.
 */
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please check your MongoDB connection.',
      });
    }

    const { instagramUrl, category, caption } = req.body ?? {};
    const normalizedUrl = normalizeInstagramUrl(instagramUrl);

    if (!INSTAGRAM_URL_REGEX.test(normalizedUrl)) {
      return res.status(400).json({
        error:
          'Please enter a valid Instagram post or reel URL (https://www.instagram.com/p/<id>/ or /reel/<id>/).',
      });
    }

    if (!CATEGORIES.includes(category)) {
      return res.status(400).json({
        error: `Please select a valid category: ${CATEGORIES.join(', ')}`,
      });
    }

    const post = await Post.create({
      instagramUrl: normalizedUrl,
      category,
      caption: typeof caption === 'string' ? caption.trim() : '',
    });

    return res.status(201).json({
      data: post,
      message: 'Instagram post added to the gallery!',
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'This Instagram post is already in your gallery.' });
    }
    if (error.name === 'ValidationError') {
      const firstMessage = Object.values(error.errors)[0]?.message || 'Invalid post data';
      return res.status(400).json({ error: firstMessage });
    }
    return next(error);
  }
});

/**
 * POST /api/posts/bulk
 * Admin-only endpoint to add an array of Instagram URLs under one shared category.
 */
router.post('/bulk', requireAdmin, async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please check your MongoDB connection.',
      });
    }

    const { urls, category, caption = '' } = req.body ?? {};
    if (!Array.isArray(urls) || urls.length === 0) {
      return res.status(400).json({ error: 'Please provide at least one Instagram URL.' });
    }
    if (!CATEGORIES.includes(category)) {
      return res.status(400).json({
        error: `Please select a valid category: ${CATEGORIES.join(', ')}`,
      });
    }

    const uniqueValidUrls = [];
    const invalidUrls = [];
    const seen = new Set();

    for (const raw of urls) {
      const trimmed = String(raw || '').trim();
      if (!trimmed) continue;
      const normalized = normalizeInstagramUrl(trimmed);
      if (!INSTAGRAM_URL_REGEX.test(normalized)) {
        invalidUrls.push(trimmed);
        continue;
      }
      if (!seen.has(normalized)) {
        seen.add(normalized);
        uniqueValidUrls.push(normalized);
      }
    }

    if (uniqueValidUrls.length === 0) {
      return res.status(400).json({
        error: 'No valid Instagram post/reel URLs found. Expected https://www.instagram.com/p/<id>/ or /reel/<id>/',
        invalidUrls,
      });
    }

    const existingDocs = await Post.find({ instagramUrl: { $in: uniqueValidUrls } })
      .select('instagramUrl')
      .lean();
    const existingSet = new Set(existingDocs.map((doc) => doc.instagramUrl));

    const toInsert = uniqueValidUrls
      .filter((url) => !existingSet.has(url))
      .map((instagramUrl) => ({
        instagramUrl,
        category,
        caption: typeof caption === 'string' ? caption.trim() : '',
      }));

    const inserted = toInsert.length > 0 ? await Post.insertMany(toInsert, { ordered: false }) : [];
    const skippedDuplicates = uniqueValidUrls.length - toInsert.length;

    return res.status(inserted.length > 0 ? 201 : 200).json({
      data: inserted,
      insertedCount: inserted.length,
      skippedDuplicates,
      invalidUrls,
      message: `Added ${inserted.length} post(s)${
        skippedDuplicates ? `, skipped ${skippedDuplicates} duplicate(s)` : ''
      }${invalidUrls.length ? `, ignored ${invalidUrls.length} invalid URL(s)` : ''}.`,
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * PATCH /api/posts/:id
 * Admin-only endpoint to reassign a post's category or caption.
 */
router.patch('/:id', requireAdmin, async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please check your MongoDB connection.',
      });
    }

    const { category, caption } = req.body ?? {};
    const updates = {};

    if (category !== undefined) {
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({
          error: `Please select a valid category: ${CATEGORIES.join(', ')}`,
        });
      }
      updates.category = category;
    }

    if (caption !== undefined) {
      updates.caption = typeof caption === 'string' ? caption.trim() : '';
    }

    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ error: 'Post not found.' });
    }

    return res.json({ data: updated, message: `Moved post to ${updated.category}.` });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid post ID.' });
    }
    return next(error);
  }
});

/**
 * DELETE /api/posts/:id
 * Admin-only endpoint to delete a saved Instagram post.
 */
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please check your MongoDB connection.',
      });
    }

    const deleted = await Post.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'Post not found.' });
    }

    return res.json({ data: deleted, message: 'Post removed from gallery.' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid post ID.' });
    }
    return next(error);
  }
});

export default router;
