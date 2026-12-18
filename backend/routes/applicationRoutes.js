const express = require('express');
const router = express.Router();
const {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

// /api/applications
router.get('/', getApplications);
router.post('/', createApplication);

// /api/applications/:id
router.put('/:id', updateApplication);
router.delete('/:id', deleteApplication);

module.exports = router;
