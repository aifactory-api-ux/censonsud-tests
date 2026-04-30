import React from 'react';
import { TestResultOut } from '../../types/result';

interface ResultListProps {
  results: TestResultOut[];
  loading: boolean;
}

export const ResultList: React.FC<ResultListProps> = ({ results, loading }) => {
  if (loading) return <div className="loading">Loading results...</div>;
  if (results.length === 0) return <div className="empty">No results available</div>;

  return (
    <div className="result-list">
      <h2>Results</h2>
      {results.map((result) => (
        <div key={result.id} className="result-item">
          <p>Test ID: {result.test_id}</p>
          <p>Score: {result.score}%</p>
          <p>Submitted: {new Date(result.submitted_at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};
