
const express = require("express");
const { ObjectId } = require("mongodb");

const router = express.Router();

function getTasksCollection(req) {
  return req.app.locals.db.collection("tasks");
}

// GET: Fetch all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await getTasksCollection(req)
      .find({})
      .sort({ _id: -1 })
      .toArray();

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Create a new task
router.post("/", async (req, res) => {
  try {
    const {
      title,
      description = "",
      priority = "Low",
      status = "Pending"
    } = req.body || {};

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required."
      });
    }

    const newTask = {
      title: title.trim(),
      description,
      priority,
      status,
      createdAt: new Date()
    };

    const result = await getTasksCollection(req).insertOne(newTask);

    res.status(201).json({
      _id: result.insertedId,
      ...newTask
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT: Update a task
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }

    const {
      title,
      description = "",
      priority = "Low",
      status = "Pending"
    } = req.body || {};

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required."
      });
    }

    const updatedTask = {
      title: title.trim(),
      description,
      priority,
      status
    };

    const result = await getTasksCollection(req).updateOne(
      { _id: new ObjectId(id) },
      { $set: updatedTask }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json({
      _id: id,
      ...updatedTask
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE: Delete a task
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }

    const result = await getTasksCollection(req).deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.json({ message: "Task deleted successfully." });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
