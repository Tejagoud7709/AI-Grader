import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ResultsPage = () => {
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await axios.get('http://localhost:5000/results');
        setResults(response.data);
      } catch (err) {
        setError('Failed to load results.');
      }
    };
    fetchResults();
  }, []);

  if (error) {
    return <div className="text-red-600 font-semibold p-4">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light to-secondary-light p-6 font-poppins">
      <h2 className="text-3xl font-bold text-primary-dark mb-6">All Results</h2>
      {results.length === 0 ? (
        <p className="text-gray-700">No submissions yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.map((result) => (
            <div key={result._id} className="bg-white rounded-lg shadow-md p-6">
              <h5 className="text-xl font-semibold mb-2">Question: {result.question}</h5>
              <p className="mb-1"><strong>Student Answer:</strong> {result.studentAnswer}</p>
              <p className="mb-1"><strong>Score:</strong> {result.score} / 10</p>
              <p className="mb-1"><strong>Feedback:</strong> {result.feedback}</p>
              <p className="text-sm text-gray-500 mt-2">Submitted: {new Date(result.submittedAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
