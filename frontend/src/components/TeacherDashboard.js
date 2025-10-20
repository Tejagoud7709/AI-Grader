import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TeacherDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/teacher-dashboard');
        setDashboardData(response.data);
      } catch (err) {
        setError('Failed to load dashboard data.');
      }
    };
    fetchDashboardData();
  }, []);

  if (error) {
    return <div className="text-red-600 font-semibold p-4">{error}</div>;
  }

  if (!dashboardData) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light to-secondary-light p-6 font-poppins">
      <h2 className="text-3xl font-bold text-primary-dark mb-6">Teacher Dashboard</h2>
      <div className="bg-white rounded-lg shadow-md p-6 max-w-xl">
        <p className="mb-2">Total Submissions: <strong>{dashboardData.totalSubmissions}</strong></p>
        <p className="mb-4">Average Score: <strong>{dashboardData.averageScore} / 10</strong></p>
        <h3 className="text-xl font-semibold mb-3">Recent Submissions</h3>
        {dashboardData.recentSubmissions.length === 0 ? (
          <p className="text-gray-700">No recent submissions.</p>
        ) : (
          <ul className="space-y-3">
            {dashboardData.recentSubmissions.map((submission) => (
              <li key={submission._id} className="border border-gray-300 rounded p-3">
                <p><strong>Question:</strong> {submission.question}</p>
                <p><strong>Score:</strong> {submission.score} / 10</p>
                <p><strong>Feedback:</strong> {submission.feedback}</p>
                <p className="text-sm text-gray-500">Submitted: {new Date(submission.submittedAt).toLocaleString()}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;
