import React from 'react';
import { QuestionCreate } from '../../types/question';

interface QuestionFormProps {
  onSubmit: (data: QuestionCreate) => void;
  loading: boolean;
}

export const QuestionForm: React.FC<QuestionFormProps> = ({ onSubmit, loading }) => {
  const [text, setText] = React.useState('');
  const [options, setOptions] = React.useState(['', '', '', '']);
  const [correctOption, setCorrectOption] = React.useState(0);

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const testId = 1;
    onSubmit({ test_id: testId, text, options: options.filter(o => o !== ''), correct_option: correctOption });
  };

  return (
    <form onSubmit={handleSubmit} className="question-form">
      <h2>Add Question</h2>
      <div className="form-group">
        <label htmlFor="text">Question Text</label>
        <textarea
          id="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          disabled={loading}
        />
      </div>
      <div className="options-group">
        <label>Options</label>
        {options.map((opt, i) => (
          <div key={i} className="option-input">
            <input
              type="text"
              value={opt}
              onChange={(e) => handleOptionChange(i, e.target.value)}
              placeholder={`Option ${i + 1}`}
              disabled={loading}
            />
            <input
              type="radio"
              name="correct"
              checked={correctOption === i}
              onChange={() => setCorrectOption(i)}
              disabled={loading}
            />
          </div>
        ))}
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Question'}
      </button>
    </form>
  );
};
