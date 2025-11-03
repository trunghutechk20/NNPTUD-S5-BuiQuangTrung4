const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  isDelete: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Category', CategorySchema);
