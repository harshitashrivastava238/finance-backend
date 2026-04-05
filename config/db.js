const mongoose = require("mongoose");

const connectDB = async () => {
  try {
  await mongoose.connect("mongodb+srv://harshi:12345@cluster0.mbnmfwi.mongodb.net/financeDB?retryWrites=true&w=majority");
    console.log("MongoDB Connected ✅");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;