const fs = require('fs');
const path = require('path');

const travel = (req, res) => {
  try {
    // Build a path that works no matter your working directory
    const dataPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
    const file = fs.readFileSync(dataPath, 'utf8');
    const trips = JSON.parse(file);

    res.render('travel', {
      title: 'Travlr Getaways - Travel',
      trips
    });
  } catch (err) {
    console.error('Error loading trips:', err.message);
    res.render('travel', {
      title: 'Travlr Getaways - Travel',
      trips: [],
      error: 'Could not load trips.'
    });
  }
};

module.exports = { travel };
		




