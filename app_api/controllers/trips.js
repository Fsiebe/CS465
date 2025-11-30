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

module.exports = {
  tripsList,
  tripsFindByCode,
};

