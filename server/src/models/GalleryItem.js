import mongoose from 'mongoose';
import { CATEGORIES } from '../data/categories.js';

const galleryItemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, 'Item type is required'],
      enum: {
        values: ['photo', 'video'],
        message: 'Type must be either photo or video',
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
    url: {
      type: String,
      required: [true, 'URL is required'],
      unique: true,
      trim: true,
    },
    file: {
      type: String,
      trim: true,
      default: undefined,
    },
    source: {
      type: String,
      required: [true, 'Source is required'],
      enum: {
        values: ['upload', 'instagram', 'youtube'],
        message: 'Source must be upload, instagram, or youtube',
      },
    },
  },
  { timestamps: true }
);

galleryItemSchema.index({ category: 1, type: 1, createdAt: -1 });

export const GalleryItem = mongoose.model('GalleryItem', galleryItemSchema);
