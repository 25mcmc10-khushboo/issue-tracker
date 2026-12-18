
const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [1, 'Title cannot be empty'],
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  status: {
    type: String,
    enum: {
      values: ['Open', 'In Progress', 'Resolved'],
      message: 'Status must be Open, In Progress, or Resolved',
    },
    default: 'Open',
  },
  priority: {
    type: String,
    enum: {
      values: ['Low', 'Medium', 'High'],
      message: 'Priority must be Low, Medium, or High',
    },
    default: 'Medium',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Issue = mongoose.model('Issue', issueSchema);

module.exports = Issue;
