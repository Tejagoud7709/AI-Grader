// Seed script to populate MongoDB with dummy data
const mongoose = require('mongoose');
require('dotenv').config();

const Submission = require('../backend/models/Submission');

const dummyData = [
  {
    question: "What is the capital of France?",
    studentAnswer: "Paris",
    referenceAnswer: "The capital of France is Paris.",
    score: 10,
    feedback: "Perfect answer!"
  },
  {
    question: "Explain photosynthesis.",
    studentAnswer: "Plants make food using sun.",
    referenceAnswer: "Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce glucose and oxygen.",
    score: 5,
    feedback: "Basic understanding, but needs more detail on the process."
  },
  {
    question: "What is 2 + 2?",
    studentAnswer: "4",
    referenceAnswer: "2 + 2 equals 4.",
    score: 10,
    feedback: "Correct!"
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Submission.deleteMany(); // Clear existing data
    await Submission.insertMany(dummyData);
    console.log('Dummy data inserted');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seedDatabase();
