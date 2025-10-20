const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const multer = require('multer');
const pdfParse = require('pdf-parse');
require('dotenv').config({ path: '../.env' });

const Submission = require('./models/Submission');

const app = express();
const PORT = process.env.PORT || 5000;
const AI_ENGINE_URL = process.env.AI_ENGINE_URL || 'http://localhost:8000/evaluate';

// Middleware
app.use(cors());
app.use(express.json());

// Multer setup for file uploads with validation
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  }
});

// Check if MONGODB_URI is defined
if (!process.env.MONGODB_URI) {
  console.error('Error: MONGODB_URI is not defined in environment variables.');
  process.exit(1);
}

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes

// POST /submit - Submit student answer (supports both PDF uploads and text)
app.post('/submit', upload.fields([{ name: 'studentAnswerFile', maxCount: 1 }, { name: 'referenceAnswerFile', maxCount: 1 }]), async (req, res) => {
  try {
    const { question, studentAnswer, referenceAnswer } = req.body;
    const studentFile = req.files?.studentAnswerFile?.[0];
    const referenceFile = req.files?.referenceAnswerFile?.[0];

    // Validation
    if (!question || (!studentAnswer && !studentFile) || (!referenceAnswer && !referenceFile)) {
      return res.status(400).json({ error: 'Question, student answer (text or PDF), and reference answer (text or PDF) are required' });
    }

    let studentText = studentAnswer || '';
    let referenceText = referenceAnswer || '';

    // Extract text from PDFs if provided
    if (studentFile) {
      try {
        const studentData = await pdfParse(studentFile.buffer);
        studentText = studentData.text.trim();
        if (!studentText) {
          return res.status(400).json({ error: 'Student PDF contains no extractable text' });
        }
        console.log('Extracted student answer text from PDF');
      } catch (err) {
        console.error('Error extracting text from student PDF:', err.message);
        return res.status(400).json({ error: 'Invalid or corrupted student answer PDF. Please ensure the PDF is not password-protected and contains text.' });
      }
    }

    if (referenceFile) {
      try {
        const referenceData = await pdfParse(referenceFile.buffer);
        referenceText = referenceData.text.trim();
        if (!referenceText) {
          return res.status(400).json({ error: 'Reference PDF contains no extractable text' });
        }
        console.log('Extracted reference answer text from PDF');
      } catch (err) {
        console.error('Error extracting text from reference PDF:', err.message);
        return res.status(400).json({ error: 'Invalid or corrupted reference answer PDF. Please ensure the PDF is not password-protected and contains text.' });
      }
    }

    // Call AI engine to grade
    const aiResponse = await axios.post(AI_ENGINE_URL, {
      question,
      studentAnswer: studentText,
      keyAnswer: referenceText
    });

    const { score, feedback } = aiResponse.data;

    // Save to database
    const submission = new Submission({
      question,
      studentAnswer: studentText,
      referenceAnswer: referenceText,
      score,
      feedback
    });

    await submission.save();

    console.log(`Submission saved with score: ${score}`);
    res.status(201).json({
      id: submission._id,
      score,
      feedback
    });
  } catch (error) {
    console.error('Error in /submit:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /evaluate/:id - Get graded submission
app.get('/evaluate/:id', async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ error: 'Submission not found' });
    }
    res.json(submission);
  } catch (error) {
    console.error('Error in /evaluate:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /results - Get all submissions
app.get('/results', async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ submittedAt: -1 });
    res.json(submissions);
  } catch (error) {
    console.error('Error in /results:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /teacher-dashboard - Dashboard data
app.get('/teacher-dashboard', async (req, res) => {
  try {
    const totalSubmissions = await Submission.countDocuments();
    const averageScore = await Submission.aggregate([
      { $group: { _id: null, avgScore: { $avg: '$score' } } }
    ]);
    const avgScore = averageScore.length > 0 ? averageScore[0].avgScore : 0;

    res.json({
      totalSubmissions,
      averageScore: Math.round(avgScore * 100) / 100,
      recentSubmissions: await Submission.find().sort({ submittedAt: -1 }).limit(5)
    });
  } catch (error) {
    console.error('Error in /teacher-dashboard:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
