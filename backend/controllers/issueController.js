const mongoose = require('mongoose');
const Issue = require('../models/issue');

const ALLOWED_STATUSES = ['Open', 'In Progress', 'Resolved'];
const ALLOWED_PRIORITIES = ['Low', 'Medium', 'High'];

// Helper to check whether :id is a valid 24-hex MongoDB ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/issues?status=&priority=&search=
const getIssues = async (req, res) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};

    if (status && status !== 'All') {
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid status filter value' });
      }
      filter.status = status;
    }

    if (priority && priority !== 'All') {
      if (!ALLOWED_PRIORITIES.includes(priority)) {
        return res.status(400).json({ message: 'Invalid priority filter value' });
      }
      filter.priority = priority;
    }

    if (search && search.trim() !== '') {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escapedSearch, 'i');
      filter.$or = [{ title: regex }, { description: regex }];
    }

    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(issues);
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching issues', error: error.message });
  }
};

// POST /api/issues
const createIssue = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;

    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required and cannot be empty' });
    }

    const issueData = {
      title: title.trim(),
    };

    if (description !== undefined) {
      issueData.description = String(description).trim();
    }
    if (status !== undefined) {
      issueData.status = status;
    }
    if (priority !== undefined) {
      issueData.priority = priority;
    }

    const createdIssue = await Issue.create(issueData);
    return res.status(201).json(createdIssue);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Server error while creating issue', error: error.message });
  }
};

// PATCH /api/issues/:id
const updateIssue = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid issue ID format' });
    }

    const allowedUpdates = ['title', 'description', 'status', 'priority'];
    const updates = {};

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        if (key === 'title') {
          if (typeof req.body.title !== 'string' || req.body.title.trim() === '') {
            return res.status(400).json({ message: 'Title cannot be empty' });
          }
          updates.title = req.body.title.trim();
        } else if (key === 'description') {
          updates.description = String(req.body.description).trim();
        } else {
          updates[key] = req.body[key];
        }
      }
    }

    const updatedIssue = await Issue.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedIssue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    return res.status(200).json(updatedIssue);
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Server error while updating issue', error: error.message });
  }
};

// DELETE /api/issues/:id
const deleteIssue = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid issue ID format' });
    }

    const deletedIssue = await Issue.findByIdAndDelete(id);

    if (!deletedIssue) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    return res.status(200).json({ message: 'Issue deleted successfully', id: deletedIssue._id });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid issue ID format' });
    }
    return res.status(500).json({ message: 'Server error while deleting issue', error: error.message });
  }
};

module.exports = {
  getIssues,
  createIssue,
  updateIssue,
  deleteIssue,
};