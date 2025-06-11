const mongoose = require('mongoose');

const AttorneySchema = new mongoose.Schema({
  name: String,
  experience: Number,
  lawFirm: String,
  photoUrl: String
});

module.exports = mongoose.model('Attorney', AttorneySchema);
