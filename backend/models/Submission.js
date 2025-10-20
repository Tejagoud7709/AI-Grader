const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  studentAnswer: {
    type: String,
    required: true
  },
  referenceAnswer: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    min: 0,
    max: 10
  },
  feedback: {
    type: String
  },
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Submission', submissionSchema);
