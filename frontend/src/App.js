import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SubmissionPage from './components/SubmissionPage';
import TeacherDashboard from './components/TeacherDashboard';
import ResultsPage from './components/ResultsPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-r from-primary to-secondary font-poppins">
        <nav className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex-shrink-0 text-2xl font-bold text-primary-dark">
                <Link to="/">AI Grader</Link>
              </div>
              <div className="hidden md:flex space-x-8">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-primary-dark font-semibold transition-colors duration-300"
                >
                  Submit Answer
                </Link>
                <Link
                  to="/results"
                  className="text-gray-700 hover:text-primary-dark font-semibold transition-colors duration-300"
                >
                  Results
                </Link>
                <Link
                  to="/teacher-dashboard"
                  className="text-gray-700 hover:text-primary-dark font-semibold transition-colors duration-300"
                >
                  Teacher Dashboard
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-4xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<SubmissionPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
