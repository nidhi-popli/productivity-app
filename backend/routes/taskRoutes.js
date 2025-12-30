const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

/* GET all tasks */
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

/* CREATE a task */
router.post("/", async (req, res) => {
  try {
    const task = new Task({ title: req.body.title });
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: "Failed to create task" });
  }
});

module.exports = router;
