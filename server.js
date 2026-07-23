require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const registrationsRouter = require('./routes/registrations');

const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/registrations', registrationsRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});