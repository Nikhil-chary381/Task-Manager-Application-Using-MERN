import User from "../models/user.model.js";
import Task from "../models/task.model.js";

// Get all users with their tasks
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all users with their tasks
export const getAllUsersWithTasks = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    
    // Get tasks for each user
    const usersWithTasks = await Promise.all(
      users.map(async (user) => {
        const tasks = await Task.find({ user: user._id }).sort({ createdAt: -1 });
        return {
          ...user.toObject(),
          tasks,
          taskCount: tasks.length
        };
      })
    );

    res.json(usersWithTasks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get all tasks from all users
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

