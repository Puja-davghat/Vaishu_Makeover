import mongoose from 'mongoose';
import { CATEGORIES } from '../data/categories.js';

export const INSTAGRAM_URL_REGEX = /^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/$/;

/**
 * Strips query strings / hashes and ensures a trailing slash for canonical Instagram post URLs.
 * @param {string} rawUrl
 * @returns {string}
 */
export function normalizeInstagramUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  const cleaned = rawUrl.trim().split('?')[0].split('#')[0];
  if (!cleaned) return '';
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

const postSchema = new mongoose.Schema(
  {
    instagramUrl: {
      type: String,
      required: [true, 'Instagram post URL is required'],
      unique: true,
      trim: true,
      set: normalizeInstagramUrl,
      validate: {
        validator: (value) => INSTAGRAM_URL_REGEX.test(value),
        message:
          'Please enter a valid Instagram URL like https://www.instagram.com/p/<id>/ or /reel/<id>/',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: `Category must be one of: ${CATEGORIES.join(', ')}`,
      },
    },
    caption: {
      type: String,
      trim: true,
      default: '',
      maxlength: [400, 'Caption cannot exceed 400 characters'],
    },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const Post = mongoose.model('Post', postSchema);
