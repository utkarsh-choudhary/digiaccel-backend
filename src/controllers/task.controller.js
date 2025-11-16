const Task = require("../models/task.model");
const { getWeekStart, getWeekEnd } = require("../utils/weekHelper");

/**
 * Create a new task
 * POST /api/tasks
 */
const createTask = async (req, res) => {
  try {
    const { title, description, dateTime, priority } = req.body;

    const task = new Task({
      user: req.user._id,
      title,
      description,
      dateTime,
      priority: priority || "Low",
    });

    const savedTask = await task.save();

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: savedTask,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating task",
      error: error.message,
    });
  }
};

/**
 * Get all tasks
 * GET /api/tasks
 */
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      data: tasks,
      count: tasks.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving tasks",
      error: error.message,
    });
  }
};

/**
 * Get tasks grouped by week
 * GET /api/tasks/weeks
 */
const getTasksGroupedByWeek = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({
      dateTime: 1,
    });

    // Group tasks by week
    const weekMap = new Map();

    tasks.forEach((task) => {
      const weekStart = getWeekStart(task.dateTime);
      const weekEnd = getWeekEnd(task.dateTime);
      const weekKey = weekStart.toISOString();

      if (!weekMap.has(weekKey)) {
        weekMap.set(weekKey, {
          weekStart: weekStart.toISOString(),
          weekEnd: weekEnd.toISOString(),
          openTasksCount: 0,
          completedTasksCount: 0,
          tasks: [],
        });
      }

      const weekData = weekMap.get(weekKey);
      weekData.tasks.push(task);

      if (task.status === "Open") {
        weekData.openTasksCount++;
      } else if (task.status === "Completed") {
        weekData.completedTasksCount++;
      }
    });

    // Convert Map to Array
    const weeks = Array.from(weekMap.values());

    res.status(200).json({
      success: true,
      message: "Tasks grouped by week retrieved successfully",
      data: weeks,
      count: weeks.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving tasks grouped by week",
      error: error.message,
    });
  }
};

/**
 * Search tasks by keyword in title or description
 * GET /api/tasks/search?q=keyword
 */
const searchTasks = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === "") {
      return res.status(400).json({
        success: false,
        message: 'Search query parameter "q" is required',
      });
    }

    const tasks = await Task.find({
      user: req.user._id,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Search completed successfully",
      data: tasks,
      count: tasks.length,
      query: q,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error searching tasks",
      error: error.message,
    });
  }
};

/**
 * Update a task
 * PUT /api/tasks/:id
 */
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or you don't have permission to update it",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating task",
      error: error.message,
    });
  }
};

/**
 * Delete a task
 * DELETE /api/tasks/:id
 */
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or you don't have permission to delete it",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting task",
      error: error.message,
    });
  }
};

/**
 * Update task status
 * PATCH /api/tasks/:id/status
 */
const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !["Open", "Completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either "Open" or "Completed"',
      });
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { status },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or you don't have permission to update it",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task status updated successfully",
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating task status",
      error: error.message,
    });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTasksGroupedByWeek,
  searchTasks,
  updateTask,
  deleteTask,
  updateTaskStatus,
};
