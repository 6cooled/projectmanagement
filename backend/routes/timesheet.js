const express = require("express");
const router = express.Router();
const Timesheet = require("../models/Timesheet");

// GET today's timesheet
router.get("/today", async (req, res) => {
  const today = new Date().toDateString();
  let ts = await Timesheet.findOne({ date: today });
  if (!ts) {
    ts = new Timesheet();
    await ts.save();
  }
  res.json(ts);
});

// PUT update timesheet
router.put("/", async (req, res) => {
  const today = new Date().toDateString();
  const ts = await Timesheet.findOneAndUpdate(
    { date: today },
    req.body,
    { new: true, upsert: true }
  );
  res.json(ts);
});

module.exports = router;
