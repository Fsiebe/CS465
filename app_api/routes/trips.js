const { requireAuth } = require('../middleware/auth');

// app_api/routes/trips.js
const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');

// /api/trips (GET all, POST new)
router
  .route('/trips')
  .get(ctrlTrips.tripsList)
  .post(ctrlTrips.tripsAddTrip);

// /api/trips/:tripCode (GET one, PUT update, DELETE)
router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(ctrlTrips.tripsUpdateTrip)
  .delete(ctrlTrips.tripsDeleteTrip);

module.exports = router;

