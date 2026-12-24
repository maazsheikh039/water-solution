import mongoose from 'mongoose';

const waterReportSchema = new mongoose.Schema(
  {
    areaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Area',
      required: true,
    },
    areaNameEn: {
      type: String,
      required: true,
      trim: true,
    },
    areaNameUr: {
      type: String,
      required: true,
      trim: true,
    },
    streetNumber: {
      type: String,
      required: true,
      trim: true,
    },
    galiNumber: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
    },
    houseNumber: {
      type: String,
      required: true,
      trim: true,
      maxlength: 40,
    },
    addressKey: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    hasWater: {
      type: Boolean,
      required: true,
    },
    reportedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  { timestamps: true }
);

waterReportSchema.index({ areaId: 1, streetNumber: 1 });

export const WaterReport = mongoose.model('WaterReport', waterReportSchema);
