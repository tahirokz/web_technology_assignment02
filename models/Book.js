const mongoose = require("mongoose")

// Book Schema Definition
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide a book title"],
    trim: true,
  },
  author: {
    type: String,
    required: [true, "Please provide an author name"],
    trim: true,
  },
  genre: {
    type: String,
    trim: true,
  },
  price: {
    type: Number,
    required: [true, "Please provide a book price"],
    min: [0, "Price cannot be negative"],
  },
  publishedDate: {
    type: Date,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

// Export Book Model
module.exports = mongoose.model("Book", bookSchema)
