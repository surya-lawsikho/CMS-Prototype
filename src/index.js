// src/index.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');

const app = express();
app.use(bodyParser.json());
app.use(require('cors')());

/* mount routes - we'll define them later */
app.use('/auth', require('./routes/authRoutes'));
app.use('/orgs', require('./routes/orgRoutes'));
app.use('/brands', require('./routes/brandRoutes'));
app.use('/courses', require('./routes/courseRoutes'));
app.use('/contents', require('./routes/contentRoutes'));
app.use('/roles', require('./routes/roleRoutes'));

// Add a basic health check route
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 4000;

sequelize.sync({ alter: true })   // alter:true for prototype (migrations recommended for prod)
  .then(() => {
    console.log('DB synced successfully');
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });
  })
  .catch(err => {
    console.error('DB sync error:', err);
    process.exit(1);
  });
