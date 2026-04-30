import React from 'react';
import { QuestionOut } from '../../types/question';

interface QuestionListProps {
  questions: QuestionOut[];
  onDelete: (id: number) => void;
  loading: boolean;
}

export const QuestionList: React.FC<QuestionListProps> = ({ questions, onDelete, loading }) => {
  if (loading) return <div className="loading">Loading questions...</div>;
  if (questions.length === 0) return <div className="empty">No questions available</div>;

  return (
    <div className="question-list">
      <h2>Questions</h2>
      {questions.map((question, idx) => (
        <div key={question.id} className="question-item">
          <p><strong>Q{idx + 1}:</strong> {question.text}</p>
          <ul>
            {question.options.map((opt, i) => (
              <li key={i}>{opt}</li>
            ))}
          </ul>
          <button onClick={() => onDelete(question.id)} disabled={loading}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};
