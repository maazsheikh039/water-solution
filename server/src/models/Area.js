import mongoose from 'mongoose';

const streetSchema = new mongoose.Schema(
  {
    number: {
      type: String,
      required: true,
      trim: true,
    },
    labelEn: {
      type: String,
      required: true,
      trim: true,
    },
    labelUr: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const areaSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    nameEn: {
      type: String,
      required: true,
      trim: true,
    },
    nameUr: {
      type: String,
      required: true,
      trim: true,
    },
    streets: {
      type: [streetSchema],
      default: [],
    },
  },
  { timestamps: true }
);

export const Area = mongoose.model('Area', areaSchema);
