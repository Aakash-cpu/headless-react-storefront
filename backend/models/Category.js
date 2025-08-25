const { Schema, model } = require('mongoose');

const CategorySchema = new Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true }
}, { timestamps: true });

module.exports = model('Category', CategorySchema);
