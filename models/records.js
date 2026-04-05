const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema({
  amount: Number,
  type: String,
  category: String
});

module.exports = mongoose.model("Record", recordSchema);