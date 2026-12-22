const mongoose = require('mongoose');
const Application = require('../models/Application');

// Helper: escape special regex characters in user search input
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Helper: handle validation and server errors consistently across endpoints
const handleError = (res, error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({ message: messages.join(', ') });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: `Invalid value for ${error.path || 'field'}` });
  }
  console.error('Controller error:', error.message);
  return res.status(500).json({ message: 'Server error. Please try again.' });
};

// Helper: parse and validate an optional date value
const parseDateValue = (value) => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

// @desc    Get all internship applications (supports optional search & status query params)
// @route   GET /api/applications
const getApplications = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (typeof search === 'string' && search.trim()) {
      // Case-insensitive partial match on companyName (regex-safe)
      filter.companyName = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }

    if (typeof status === 'string' && status && status !== 'All') {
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
    const { companyName, role, location, appliedDate, status, notes } = req.body || {};

    let resolvedDate = Date.now();
    if (appliedDate !== undefined && appliedDate !== null && String(appliedDate).trim() !== '') {
      const parsedDate = parseDateValue(appliedDate);
      if (!parsedDate) {
        return res.status(400).json({ message: 'Please provide a valid application date' });
      }
      resolvedDate = parsedDate;
    }

    const application = await Application.create({
      companyName,
      role,
      location,
      appliedDate: resolvedDate,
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

    const { companyName, role, location, appliedDate, status, notes } = req.body || {};
    const updates = {};

    if (companyName !== undefined) updates.companyName = companyName;
    if (role !== undefined) updates.role = role;
    if (location !== undefined) updates.location = location;
    if (status !== undefined) updates.status = status;
    if (notes !== undefined) updates.notes = notes;
    if (appliedDate !== undefined) {
      if (appliedDate === null || String(appliedDate).trim() === '') {
        return res.status(400).json({ message: 'Application date is required' });
      }
      const parsedDate = parseDateValue(appliedDate);
      if (!parsedDate) {
        return res.status(400).json({ message: 'Please provide a valid application date' });
      }
      updates.appliedDate = parsedDate;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const updated = await Application.findByIdAndUpdate(id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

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
