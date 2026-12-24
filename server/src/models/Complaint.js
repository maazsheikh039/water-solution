import mongoose from 'mongoose';

export const PROBLEM_TYPES = [
  'no_water',
  'low_pressure',
  'leakage',
  'dirty_water',
  'standing_water',
];

export const LANGUAGES = ['en', 'ur'];

export const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Completed'];
export const OPEN_STATUSES = ['Pending', 'In Progress'];

const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: COMPLAINT_STATUSES,
      required: true,
    },
    at: {
      type: Date,
      required: true,
      default: Date.now,
    },
    teamName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    note: {
      type: String,
      default: '',
      trim: true,
      maxlength: 200,
    },
    actor: {
      type: String,
      enum: ['system', 'admin', 'citizen'],
      default: 'system',
    },
  },
  { _id: false }
);

const complaintSchema = new mongoose.Schema(
  {
    complaintCode: {
      type: String,
      required: true,
      unique: true,
      match: /^\d{4}$/,
    },
    language: {
      type: String,
      enum: LANGUAGES,
      default: 'en',
      required: true,
    },
    problemType: {
      type: String,
      enum: PROBLEM_TYPES,
      required: true,
    },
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
      trim: true,
    },
    details: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    status: {
      type: String,
      enum: COMPLAINT_STATUSES,
      default: 'Pending',
      required: true,
    },
    teamName: {
      type: String,
      default: '',
      trim: true,
      maxlength: 80,
    },
    inProgressAt: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    reopenedAt: {
      type: Date,
      default: null,
    },
    citizenConfirmedSolved: {
      type: Boolean,
      default: null,
    },
    citizenFeedbackAt: {
      type: Date,
      default: null,
    },
    statusHistory: {
      type: [statusHistorySchema],
      default: [],
    },
  },
  { timestamps: true }
);

// Enforce at most one open complaint per house per problem type.
complaintSchema.index(
  { addressKey: 1, problemType: 1 },
  {
    unique: true,
    name: 'uniq_open_complaint_per_house_problem',
    partialFilterExpression: {
      status: { $in: OPEN_STATUSES },
    },
  }
);

complaintSchema.index({ createdAt: -1 });
complaintSchema.index({ areaId: 1, streetNumber: 1, status: 1 });

export const Complaint = mongoose.model('Complaint', complaintSchema);
