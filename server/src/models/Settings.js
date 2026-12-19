import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'site_settings',
      unique: true,
    },
    openPostsOnInstagram: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const Settings = mongoose.model('Settings', settingsSchema);

/**
 * Reads the singleton Settings document, creating it with defaults if missing.
 */
export async function getSiteSettings() {
  const existing = await Settings.findOne({ key: 'site_settings' }).lean();
  if (existing) return existing;
  const created = await Settings.create({ key: 'site_settings', openPostsOnInstagram: false });
  return created.toObject();
}
