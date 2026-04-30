import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import App from '../src/App';

vi.mock('../src/hooks/useAuth', () => ({
  useAuth: () => ({
    user: null,
    loading: false,
    error: null,
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
  }),
}));

describe('App', () => {
  it('renders without crashing for unauthenticated user', () => {
    render(<App />);
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });
});