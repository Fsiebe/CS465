const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');

// /api/trips
router
  .route('/trips')
  .get(ctrlTrips.tripsList);

// /api/trips/:tripCode
router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode);

module.exports = router;

