const express = require("express");
const router = express.Router();

const Record = require("../models/records");

// ADD RECORD
router.get("/add/:amount/:type/:category", async (req, res) => {
  const { amount, type, category } = req.params;

  const newRecord = new Record({
    amount,
    type,
    category
  });

  await newRecord.save();

  const allRecords = await Record.find();

  res.json({
    message: "Record saved in DB ✅",
    allRecords
  });
});

// GET ALL RECORDS
router.get("/", async (req, res) => {
  const records = await Record.find();
  res.json(records);
});

module.exports = router;