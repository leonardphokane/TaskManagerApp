const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const authMiddleware = require('../middleware/auth'); // middleware to check JWT

// CREATE Task
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    const task = new Task({
      user: req.user.id, // comes from JWT
      title,
      description,
      status,
      dueDate
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.error('Create task error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET All Tasks
router.get('/', authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
  } catch (err) {
    console.error('Fetch tasks error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// UPDATE Task
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(updatedTask);
  } catch (err) {
    console.error('Update task error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE Task
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ msg: 'Task deleted' });
  } catch (err) {
    console.error('Delete task error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
