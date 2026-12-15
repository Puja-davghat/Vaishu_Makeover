import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter your name'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    service: {
      type: String,
      required: [true, 'Please select the service you booked'],
      trim: true,
      maxlength: [80, 'Service name too long'],
    },
    rating: {
      type: Number,
      required: [true, 'Please choose a star rating'],
      min: [1, 'Rating must be between 1 and 5'],
      max: [5, 'Rating must be between 1 and 5'],
    },
    comment: {
      type: String,
      required: [true, 'Please share a brief review'],
      trim: true,
      minlength: [8, 'Review must be at least 8 characters'],
      maxlength: [600, 'Review cannot exceed 600 characters'],
    },
    location: {
      type: String,
      trim: true,
      default: 'Maharashtra',
      maxlength: [60, 'Location too long'],
    },
  },
  { timestamps: true }
);

export const Review = mongoose.model('Review', reviewSchema);
