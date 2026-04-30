import React from 'react';
import { TestOut } from '../../types/test';

interface TestListProps {
  tests: TestOut[];
  onDelete: (id: number) => void;
  loading: boolean;
}

export const TestList: React.FC<TestListProps> = ({ tests, onDelete, loading }) => {
  if (loading) return <div className="loading">Loading tests...</div>;
  if (tests.length === 0) return <div className="empty">No tests available</div>;

  return (
    <div className="test-list">
      <h2>Tests</h2>
      {tests.map((test) => (
        <div key={test.id} className="test-item">
          <h3>{test.title}</h3>
          <p>{test.description}</p>
          <div className="test-actions">
            <button onClick={() => onDelete(test.id)} disabled={loading}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
