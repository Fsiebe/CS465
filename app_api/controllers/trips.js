// app_api/controllers/trips.js
const Trip = require('../../app_server/models/travlr');

// GET /api/trips - return all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find().exec();
    res.status(200).json(trips);
  } catch (err) {
    console.error('Error getting trips list:', err);
    res.status(500).json({ message: 'Error retrieving trips.' });
  }
};

// GET /api/trips/:tripCode - return one trip by code
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found.' });
    }
    res.status(200).json(trip);
  } catch (err) {
    console.error('Error getting trip by code:', err);
    res.status(500).json({ message: 'Error retrieving trip.' });
  }
};

// POST /api/trips - create a new trip
const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = await Trip.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });
    res.status(201).json(newTrip);
  } catch (err) {
    console.error('Error creating trip:', err);
    res.status(400).json({ message: 'Error creating trip.', error: err.message });
  }
};

// PUT /api/trips/:tripCode - update an existing trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const updatedTrip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        $set: {
          name: req.body.name,
          length: req.body.length,
          start: req.body.start,
          resort: req.body.resort,
          perPerson: req.body.perPerson,
          image: req.body.image,
          description: req.body.description
        }
      },
      { new: true }
    ).exec();

    if (!updatedTrip) {
      return res.status(404).json({ message: 'Trip not found.' });
    }

    res.status(200).json(updatedTrip);
  } catch (err) {
    console.error('Error updating trip:', err);
    res.status(400).json({ message: 'Error updating trip.', error: err.message });
  }
};

// DELETE /api/trips/:tripCode - delete a trip
const tripsDeleteTrip = async (req, res) => {
  try {
    const result = await Trip.deleteOne({ code: req.params.tripCode }).exec();

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Trip not found.' });
    }

    res.status(204).json(null); // No content
  } catch (err) {
    console.error('Error deleting trip:', err);
    res.status(400).json({ message: 'Error deleting trip.', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip,
};

