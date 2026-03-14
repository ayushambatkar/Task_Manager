import Tasks from '../models/Task.js';
import { isValidStatus } from '../utils/status.js';

const createTask = async (req, res, next) => {
  try {
    const { title, description, status, assignedTo } = req.body;
    if (!title) return res.status(400).json({ message: 'title is required' });
    if (status && !isValidStatus(status)) return res.status(400).json({ message: 'invalid status' });

    const task = await Tasks.create({
      title,
      description,
      status,
      assignedTo,
      createdBy: req.user.id,
    });

    return res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) filter.title = { $regex: search, $options: 'i' };

    // By default, return tasks created by the user only
    filter.createdBy = req.user.id;

    const tasks = await Tasks.find(filter).populate('assignedTo', 'name email').populate('createdBy', 'name email');

    return res.json({ tasks });
  } catch (err) {
    next(err);
  }
};

const getTaskById = async (req, res, next) => {
  try {
    const task = await Tasks.findById(req.params.id).populate('assignedTo', 'name email').populate('createdBy', 'name email');
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.createdBy._id.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    return res.json({ task });
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    if (status && !isValidStatus(status)) return res.status(400).json({ message: 'invalid status' });

    const task = await Tasks.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.createdBy.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;

    await task.save();
    return res.json({ task });
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const task = await Tasks.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.createdBy.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await task.deleteOne();
    return res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};

export default { createTask, getTasks, getTaskById, updateTask, deleteTask };
