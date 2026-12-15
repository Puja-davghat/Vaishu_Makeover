import mongoose from 'mongoose';

const galleryItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Makeup', 'Mehndi', 'Saree Draping', 'Beauty & Skin', 'Hairstyling'],
    },
    caption: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true, trim: true },
    aspectRatio: {
      type: String,
      enum: ['tall', 'portrait', 'square'],
      default: 'portrait',
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const GalleryItem = mongoose.model('GalleryItem', galleryItemSchema);
