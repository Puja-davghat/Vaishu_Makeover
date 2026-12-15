import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone / WhatsApp number is required'],
      trim: true,
      match: [/^[+\d\s()-]{8,18}$/, 'Please enter a valid phone number'],
    },
    service: {
      type: String,
      required: [true, 'Please choose a service'],
      trim: true,
      maxlength: [80, 'Service name too long'],
    },
    date: {
      type: String,
      required: [true, 'Preferred event date is required'],
      trim: true,
    },
    message: {
      type: String,
      trim: true,
      default: '',
      maxlength: [800, 'Message cannot exceed 800 characters'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model('Booking', bookingSchema);
