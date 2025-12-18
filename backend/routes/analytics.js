const router = require("express").Router();
const Task = require("../models/Task");

router.get("/project/:id", async (req, res) => {
  const tasks = await Task.find({ projectId: req.params.id });
  res.json({
    total: tasks.length,
    done: tasks.filter(t => t.status === "DONE").length
  });
});

module.exports = router;
