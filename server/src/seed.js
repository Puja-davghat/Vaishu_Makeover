import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDatabase } from './config/db.js';
import { Service } from './models/Service.js';
import { GalleryItem } from './models/GalleryItem.js';
import { Post } from './models/Post.js';
import { Review } from './models/Review.js';
import { getSiteSettings } from './models/Settings.js';
import {
  defaultServices,
  defaultGallery,
  defaultPosts,
  defaultReviews,
} from './data/defaults.js';

dotenv.config();

const LEGACY_CATEGORY_MAP = {
  Makeup: 'Bridal Makeup',
  Hairstyling: 'Hair',
  'Beauty & Skin': 'Wedding',
};

/**
 * Populates empty collections with default portfolio items, Instagram posts, and reviews,
 * and migrates any legacy gallery category labels to the unified CATEGORIES list.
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
  } else {
    // Keep existing Atlas gallery items aligned with the shared CATEGORIES list
    await Promise.all(
      Object.entries(LEGACY_CATEGORY_MAP).map(([legacyName, currentName]) =>
        GalleryItem.updateMany({ category: legacyName }, { $set: { category: currentName } })
      )
    );
  }

  const postCount = await Post.countDocuments();
  if (force || postCount === 0) {
    if (force) await Post.deleteMany({});
    await Post.insertMany(defaultPosts, { ordered: false }).catch(() => {});
  }

  const reviewCount = await Review.countDocuments();
  if (force || reviewCount === 0) {
    if (force) await Review.deleteMany({});
    await Review.insertMany(defaultReviews);
  }

  await getSiteSettings();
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
      console.log(
        '[Seed] Services, gallery items, 43 Instagram posts, settings, and initial reviews seeded successfully.'
      );
    })
    .catch((err) => {
      console.error('[Seed] Error:', err);
      process.exitCode = 1;
    })
    .finally(async () => {
      await mongoose.disconnect();
    });
}
