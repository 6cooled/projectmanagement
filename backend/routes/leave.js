const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");

// GET all leaves
router.get("/", async (req, res) => {
  const leaves = await Leave.find();
  res.json(leaves);
});

// POST new leave
router.post("/", async (req, res) => {
  const leave = new Leave(req.body);
  await leave.save();
  res.json(leave);
});

// PUT update leave status
router.put("/:id", async (req, res) => {
  const leave = await Leave.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(leave);
});

module.exports = router;
