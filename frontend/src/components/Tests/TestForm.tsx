import React from 'react';
import { TestCreate } from '../../types/test';

interface TestFormProps {
  onSubmit: (data: TestCreate) => void;
  loading: boolean;
}

export const TestForm: React.FC<TestFormProps> = ({ onSubmit, loading }) => {
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, description: description || undefined });
  };

  return (
    <form onSubmit={handleSubmit} className="test-form">
      <h2>Create Test</h2>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={loading}
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={loading}
        />
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Test'}
      </button>
    </form>
  );
};
