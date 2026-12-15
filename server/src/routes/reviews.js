import { Router } from 'express';
import { Review } from '../models/Review.js';
import { isDatabaseConnected } from '../config/db.js';
import { defaultReviews } from '../data/defaults.js';

const router = Router();

/**
 * Computes average rating and count for a list of review documents.
 */
function summarizeReviews(reviews) {
  const count = reviews.length;
  const average =
    count === 0
      ? 5.0
      : Number((reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / count).toFixed(1));
  return { count, average };
}

/**
 * GET /api/reviews
 * Lists client reviews newest-first alongside rating summary metrics.
 */
router.get('/', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.json({
        data: defaultReviews,
        summary: summarizeReviews(defaultReviews),
        source: 'fallback',
      });
    }

    const reviews = await Review.find().sort({ createdAt: -1 }).limit(50).lean();
    return res.json({
      data: reviews,
      summary: summarizeReviews(reviews),
      source: 'mongodb',
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * POST /api/reviews
 * Persists a new verified client review into MongoDB.
 */
router.post('/', async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please ensure MongoDB is running.',
      });
    }

    const { name, service, rating, comment, location } = req.body ?? {};
    const review = await Review.create({
      name,
      service,
      rating: Number(rating),
      comment,
      location: location || 'Maharashtra',
    });

    const allReviews = await Review.find().sort({ createdAt: -1 }).limit(50).lean();
    return res.status(201).json({
      data: review,
      summary: summarizeReviews(allReviews),
      message: 'Thank you! Your review has been published.',
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstMessage = Object.values(error.errors)[0]?.message || 'Invalid review data';
      return res.status(400).json({ error: firstMessage });
    }
    return next(error);
  }
});

export default router;
