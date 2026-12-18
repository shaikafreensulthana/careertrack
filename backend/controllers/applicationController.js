const mongoose = require('mongoose');
const Application = require('../models/Application');

// Helper: handle validation and server errors consistently across endpoints
const handleError = (res, error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({ message: messages.join(', ') });
  }
  console.error('Controller error:', error.message);
  return res.status(500).json({ message: 'Server error. Please try again.' });
};

// @desc    Get all internship applications (supports optional search & status query params)
// @route   GET /api/applications
const getApplications = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      // Case-insensitive partial match on companyName
      filter.companyName = { $regex: search.trim(), $options: 'i' };
    }

    if (status && status !== 'All') {
      filter.status = status;
    }

    const applications = await Application.find(filter).sort({
      appliedDate: -1,
      createdAt: -1,
    });

    return res.status(200).json(applications);
  } catch (error) {
    return handleError(res, error);
  }
};

// @desc    Add a new internship application
// @route   POST /api/applications
const createApplication = async (req, res) => {
  try {
    const { companyName, role, location, appliedDate, status, notes } = req.body;

    const application = await Application.create({
      companyName,
      role,
      location,
      appliedDate: appliedDate || Date.now(),
      status: status || 'Applied',
      notes,
    });

    return res.status(201).json(application);
  } catch (error) {
    return handleError(res, error);
  }
};

// @desc    Update an existing internship application
// @route   PUT /api/applications/:id
const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid application ID' });
    }

    const { companyName, role, location, appliedDate, status, notes } = req.body;

    const updated = await Application.findByIdAndUpdate(
      id,
      { companyName, role, location, appliedDate, status, notes },
      { returnDocument: 'after', runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Application not found' });
    }

    return res.status(200).json(updated);
  } catch (error) {
    return handleError(res, error);
  }
};

// @desc    Delete an internship application
// @route   DELETE /api/applications/:id
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid application ID' });
    }

    const deleted = await Application.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Application not found' });
    }

    return res.status(200).json({ message: 'Application deleted successfully', id });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
};
