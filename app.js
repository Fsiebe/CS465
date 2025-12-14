const express = require('express');
const path = require('path');
const logger = require('morgan');
const hbs = require('hbs');
const cors = require('cors');

// connect to MongoDB
require('./app_server/models/db');
require('./app_server/models/travlr'); // Trip model (already used)
require('./app_api/models/user');      // User model (NEW)

const app = express();
const PORT = process.env.PORT || 3000;

// allow Angular (localhost:4200) to call this API (localhost:3000)
app.use(cors());

// view engine setup for the public site
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// ----- EXPRESS WEB ROUTES -----
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

app.use('/', indexRouter);
app.use('/', travelRouter);

// ----- API ROUTES -----
const tripsApiRouter = require('./app_api/routes/trips');
app.use('/api', tripsApiRouter);
const authApiRouter = require('./app_api/routes/auth');

app.use('/api', authApiRouter);
app.use('/api', tripsApiRouter);

// ----- START SERVER -----
app.listen(PORT, () => {
  console.log(`Express is running at http://localhost:${PORT}`);
});

module.exports = app;

