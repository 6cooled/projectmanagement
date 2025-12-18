const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

// GET all attendance
router.get("/", async (req, res) => {
  const data = await Attendance.find();
  res.json(data);
});

// PUT toggle online/offline
router.put("/:id", async (req, res) => {
  const { online } = req.body;
  const attendance = await Attendance.findByIdAndUpdate(
    req.params.id,
    { online },
    { new: true }
  );
  res.json(attendance);
});

module.exports = router;
