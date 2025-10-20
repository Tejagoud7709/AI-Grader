import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const SubmissionPage = () => {
  const [question, setQuestion] = useState('');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [referenceAnswer, setReferenceAnswer] = useState('');
  const [studentAnswerFile, setStudentAnswerFile] = useState(null);
  const [referenceAnswerFile, setReferenceAnswerFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    // Validation
    if (!question.trim()) {
      setError('Question is required.');
      setLoading(false);
      return;
    }
    if (!studentAnswer.trim() && !studentAnswerFile) {
      setError('Student answer (text or PDF) is required.');
      setLoading(false);
      return;
    }
    if (!referenceAnswer.trim() && !referenceAnswerFile) {
      setError('Reference answer (text or PDF) is required.');
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('question', question);
    if (studentAnswer.trim()) formData.append('studentAnswer', studentAnswer);
    if (referenceAnswer.trim()) formData.append('referenceAnswer', referenceAnswer);
    if (studentAnswerFile) formData.append('studentAnswerFile', studentAnswerFile);
    if (referenceAnswerFile) formData.append('referenceAnswerFile', referenceAnswerFile);

    try {
      const response = await axios.post('http://localhost:5000/submit', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error submitting answer. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-xl shadow-2xl max-w-4xl w-full p-8 border border-gray-200"
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          AI Grader – Automated Evaluation
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Question Input */}
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <label htmlFor="question" className="block text-gray-700 font-semibold mb-3 text-lg">
              Question
            </label>
            <textarea
              id="question"
              rows="3"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md resize-none text-gray-700"
              placeholder="Enter the question here..."
            />
          </div>

          {/* Student Answer Section */}
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <label className="block text-gray-700 font-semibold mb-3 text-lg">
              Student Answer
            </label>
            <textarea
              rows="4"
              value={studentAnswer}
              onChange={(e) => setStudentAnswer(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md resize-none text-gray-700 mb-4"
              placeholder="Enter student answer as text..."
            />
            <div className="text-center text-gray-500 mb-2">OR</div>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setStudentAnswerFile(e.target.files[0])}
              className="w-full text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          {/* Reference Answer Section */}
          <div className="bg-green-50 p-6 rounded-lg border border-green-200">
            <label className="block text-gray-700 font-semibold mb-3 text-lg">
              Reference Answer
            </label>
            <textarea
              rows="4"
              value={referenceAnswer}
              onChange={(e) => setReferenceAnswer(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-4 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md resize-none text-gray-700 mb-4"
              placeholder="Enter reference answer as text..."
            />
            <div className="text-center text-gray-500 mb-2">OR</div>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setReferenceAnswerFile(e.target.files[0])}
              className="w-full text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            {loading ? 'Evaluating...' : 'Submit for Grading'}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg text-center font-semibold"
          >
            {error}
          </motion.div>
        )}

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-xl shadow-lg border border-gray-200"
          >
            <h4 className="text-2xl font-bold mb-4 text-gray-800 text-center">Evaluation Results</h4>
            <div className="text-center">
              <div className="text-6xl font-bold text-blue-600 mb-2">{result.score}/10</div>
              <p className="text-gray-700 text-lg leading-relaxed">{result.feedback}</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default SubmissionPage;
