import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDatabase } from './config/db.js';
import { Service } from './models/Service.js';
import { GalleryItem } from './models/GalleryItem.js';
import { Review } from './models/Review.js';
import { defaultServices, defaultGallery, defaultReviews } from './data/defaults.js';

dotenv.config();

/**
 * Populates empty collections with default portfolio items and reviews.
 * Safe to call repeatedly; skips collections that already contain documents.
 */
export async function ensureSeedData({ force = false } = {}) {
  const serviceCount = await Service.countDocuments();
  if (force || serviceCount === 0) {
    if (force) await Service.deleteMany({});
    await Service.insertMany(defaultServices);
  }

  const galleryCount = await GalleryItem.countDocuments();
  if (force || galleryCount === 0) {
    if (force) await GalleryItem.deleteMany({});
    await GalleryItem.insertMany(defaultGallery);
  }

  const reviewCount = await Review.countDocuments();
  if (force || reviewCount === 0) {
    if (force) await Review.deleteMany({});
    await Review.insertMany(defaultReviews);
  }
}

// Run standalone when invoked directly via `npm run seed`
const isDirectExecution = process.argv[1]?.endsWith('seed.js');
if (isDirectExecution) {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vaishnavi_makeover';
  connectDatabase(uri)
    .then(async (connected) => {
      if (!connected) {
        process.exitCode = 1;
        return;
      }
      await ensureSeedData({ force: true });
      console.log('[Seed] Services, gallery items, and initial reviews seeded successfully.');
    })
    .catch((err) => {
      console.error('[Seed] Error:', err);
      process.exitCode = 1;
    })
    .finally(async () => {
      await mongoose.disconnect();
    });
}
