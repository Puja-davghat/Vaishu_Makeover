import { Router } from 'express';
import { Booking } from '../models/Booking.js';
import { isDatabaseConnected } from '../config/db.js';

const router = Router();

/**
 * GET /api/bookings
 * Returns recent booking inquiries (for admin verification / testing).
 */
router.get('/', async (_req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please ensure MongoDB is running.',
      });
    }
    const bookings = await Booking.find().sort({ createdAt: -1 }).limit(50).lean();
    return res.json({ data: bookings });
  } catch (error) {
    return next(error);
  }
});

/**
 * POST /api/bookings
 * Validates and saves a new bridal / makeover booking inquiry to MongoDB.
 */
router.post('/', async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        error: 'Database is currently unavailable. Please start MongoDB or book directly via WhatsApp.',
      });
    }

    const { name, phone, service, date, message } = req.body ?? {};

    // Ensure date is not in the past (compared as YYYY-MM-DD local calendar day)
    if (date) {
      const todayIso = new Date().toISOString().slice(0, 10);
      if (date < todayIso) {
        return res.status(400).json({ error: 'Please select today or a future event date.' });
      }
    }

    const booking = await Booking.create({
      name,
      phone,
      service,
      date,
      message: message || '',
    });

    return res.status(201).json({
      data: booking,
      message: 'Your booking inquiry has been saved! Vaishnavi will reach out shortly.',
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstMessage = Object.values(error.errors)[0]?.message || 'Invalid booking details';
      return res.status(400).json({ error: firstMessage });
    }
    return next(error);
  }
});

export default router;
