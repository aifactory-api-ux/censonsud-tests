import React from 'react';
import { TestOut } from '../../types/test';
import { QuestionOut } from '../../types/question';

interface TestDetailProps {
  test: TestOut;
  questions: QuestionOut[];
  onDelete: (id: number) => void;
}

export const TestDetail: React.FC<TestDetailProps> = ({ test, questions, onDelete }) => {
  return (
    <div className="test-detail">
      <h2>{test.title}</h2>
      <p>{test.description}</p>
      <div className="questions-section">
        <h3>Questions</h3>
        {questions.length === 0 ? (
          <p>No questions yet</p>
        ) : (
          questions.map((q, idx) => (
            <div key={q.id} className="question-item">
              <p><strong>Q{idx + 1}:</strong> {q.text}</p>
              <ul>
                {q.options.map((opt, i) => (
                  <li key={i}>{opt}</li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
      <button onClick={() => onDelete(test.id)}>Delete Test</button>
    </div>
  );
};
