const apiRouter = require('./app_api/routes/trips');

const express = require('express');
const morgan = require('morgan');
const path = require('path');
require('./app_server/models/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Log requests
app.use(morgan('dev'));

// Serve Travlr mockups from the /public folder
app.use(express.static(path.join(__dirname, 'public')));

// Send index.html when visiting "/"

// Test routes
const hbs = require('hbs');

// Set up Handlebars
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Import routes
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

// Use routes
app.use('/', indexRouter);
app.use('/', travelRouter);
app.use('/api', apiRouter);

app.listen(PORT, () => {
  console.log(`Express is running at http://localhost:${PORT}`);
});




