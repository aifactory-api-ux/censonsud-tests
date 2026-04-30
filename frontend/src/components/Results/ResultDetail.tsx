import React from 'react';
import { TestResultOut } from '../../types/result';

interface ResultDetailProps {
  result: TestResultOut;
}

export const ResultDetail: React.FC<ResultDetailProps> = ({ result }) => {
  return (
    <div className="result-detail">
      <h2>Test Result</h2>
      <p><strong>Test ID:</strong> {result.test_id}</p>
      <p><strong>Score:</strong> {result.score}%</p>
      <p><strong>Submitted:</strong> {new Date(result.submitted_at).toLocaleString()}</p>
    </div>
  );
};
