const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  pname: { type: String, required: true },
  pdesc: { type: String, required: true },
  pprice: { type: Number, required: true },
  pimage: { type: String, required: false },
  pqty: { type: Number, required: true },
  catid: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: false },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);