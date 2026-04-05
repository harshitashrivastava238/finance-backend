const express = require("express");
const router = express.Router();

const Record = require("../models/records");

// SUMMARY API
router.get("/summary", async (req, res) => {
  const records = await Record.find();

  let totalIncome = 0;
  let totalExpense = 0;

  records.forEach((record) => {
    if (record.type === "income") totalIncome += record.amount;
    else totalExpense += record.amount;
  });

  res.json({
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense
  });
});


router.get("/category", (req, res) => {
  const categoryData = {};

  records.forEach((record) => {
    if (!categoryData[record.category]) {
      categoryData[record.category] = 0;
    }

    if (record.type === "expense") {
      categoryData[record.category] += record.amount;
    }
  });

  res.json(categoryData);
});

module.exports = router;