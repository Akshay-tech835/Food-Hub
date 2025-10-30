// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  // Add other fields like stock, description etc if needed
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
