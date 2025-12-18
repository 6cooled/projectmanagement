const router = require("express").Router();
const Task = require("../models/Task");

router.get("/project/:id", async (req, res) => {
  res.json(await Task.find({ projectId: req.params.id }));
});

router.post("/", async (req, res) => {
  res.json(await Task.create(req.body));
});

router.put("/:id/status", async (req, res) => {
  res.json(
    await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
  );
});

module.exports = router;
