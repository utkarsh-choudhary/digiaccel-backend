const express = require("express");
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getTasksGroupedByWeek,
  searchTasks,
  updateTask,
  deleteTask,
  updateTaskStatus,
} = require("../controllers/task.controller");
const authMiddleware = require("../middleware/auth.middleware");

// All task routes require authentication
router.use(authMiddleware);

// Create a new task
router.post("/", createTask);

// Get all tasks
router.get("/", getAllTasks);

// Get tasks grouped by week
router.get("/weeks", getTasksGroupedByWeek);

// Search tasks
router.get("/search", searchTasks);

// Update a task
router.put("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

// Update task status
router.patch("/:id/status", updateTaskStatus);

module.exports = router;
