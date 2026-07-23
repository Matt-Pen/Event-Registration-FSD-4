const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  designation: String,
  dob: String,
  first: String,
  last: String,
  roll: String,
  dept: String,
  phone: String,
  email: String,
  eventname: String,
  slot: String,
  role: String,
  registeredAt: String
});

module.exports = mongoose.model('Registration', registrationSchema, 'Registrations');