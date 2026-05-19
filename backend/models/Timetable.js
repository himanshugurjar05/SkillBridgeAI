const mongoose = require('mongoose');

const TimetableSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  schedule: [
    {
      time: String,
      task: String,
      type: {
        type: String,
        enum: ['study', 'break', 'revision', 'practice', 'test', 'other'],
        default: 'study',
      },
      subject: String,
      isCompleted: {
        type: Boolean,
        default: false,
      },
    },
  ],
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Timetable', TimetableSchema);
