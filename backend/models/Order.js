const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  productId: String,
  userId: String,
  quantity: Number,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", OrderSchema);