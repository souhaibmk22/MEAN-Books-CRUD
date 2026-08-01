const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    price: { type: Number, default: 0 },
    publishedDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
