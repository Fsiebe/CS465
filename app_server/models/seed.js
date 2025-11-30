const mongoose = require('./db');
const Trip = require('./travlr');
const tripsData = require('../../data/trips.json');

const seedTrips = async () => {
  try {
    console.log('Seeding trips collection...');

    // Clear existing trips
    await Trip.deleteMany({});

    // Insert from JSON
    await Trip.insertMany(tripsData);

    console.log('Trips collection seeded successfully.');
  } catch (err) {
    console.error('Error seeding trips:', err);
  } finally {
    mongoose.connection.close();
  }
};

seedTrips();

