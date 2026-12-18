const mongoose = require('mongoose');

// Define the blueprint (Schema) for an Internship Application document
const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    appliedDate: {
      type: Date,
      required: [true, 'Application date is required'],
      default: Date.now,
    },
    status: {
      type: String,
      enum: {
        values: ['Applied', 'Interview', 'Selected', 'Rejected'],
        message: 'Status must be Applied, Interview, Selected, or Rejected',
      },
      default: 'Applied',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    // Automatically creates 'createdAt' and 'updatedAt' timestamps
    timestamps: true,
  }
);

// Create and export the Model (maps to the 'applications' collection in MongoDB)
module.exports = mongoose.model('Application', applicationSchema);
