const router = require("express").Router();
const Project = require("../models/Project");

router.get("/", async (req, res) => {
  res.json(await Project.find());
});



router.get("/:id", async (req, res) => {
  res.json(await Project.findById(req.params.id));
});


router.post("/", async (req, res) => {
  try {
    const { name, status, deadline } = req.body;

    const project = new Project({
      name,
      status,
      deadline,
    });

    await project.save();
    res.status(201).json(project);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Project creation failed" });
  }
});

module.exports = router;