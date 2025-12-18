const router = require("express").Router();
const Activity = require("../models/Activity");

router.get("/project/:id", async (req, res) => {
  res.json(await Activity.find({ projectId: req.params.id }));
});

router.post("/", async (req, res) => {
  res.json(await Activity.create(req.body));
});

module.exports = router;
