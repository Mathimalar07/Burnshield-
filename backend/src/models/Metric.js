const mongoose = require('mongoose');

const metricSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    typingSpeed: {
      type: Number, // WPM
      default: 0,
    },
    screenUsageTime: {
      type: Number, // seconds
      default: 0,
    },
    emotion: {
      type: String, // neutral, happy, sad, angry, etc
      default: null,
    },
    assessmentScore: {
      type: Number, // 0-100 score if they filled an assessment
      default: null,
    },
    burnoutRisk: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'UNKNOWN'],
      default: 'UNKNOWN',
    },
    burnoutScore: {
      type: Number, // 0-100
      default: 0,
    }
  },
  {
    timestamps: true,
  }
);

const Metric = mongoose.model('Metric', metricSchema);

module.exports = Metric;
