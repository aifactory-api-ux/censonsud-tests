import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { LoginForm } from './components/Auth/LoginForm';
import { RegisterForm } from './components/Auth/RegisterForm';
import { TestList } from './components/Tests/TestList';
import { TestForm } from './components/Tests/TestForm';
import { TestDetail } from './components/Tests/TestDetail';
import { QuestionList } from './components/Questions/QuestionList';
import { QuestionForm } from './components/Questions/QuestionForm';
import { ResultList } from './components/Results/ResultList';
import { ResultDetail } from './components/Results/ResultDetail';
import { Navbar } from './components/Layout/Navbar';
import { ProtectedRoute } from './components/Layout/ProtectedRoute';

const App: React.FC = () => {
  const { user, loading, error, login, register, logout } = useAuth();

  if (loading && !user) return <div className="loading">Loading...</div>;

  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={logout} />
      <div className="container">
        <Routes>
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/tests" replace />
              ) : (
                <LoginForm onSubmit={login} loading={loading} error={error} />
              )
            }
          />
          <Route
            path="/register"
            element={
              user ? (
                <Navigate to="/tests" replace />
              ) : (
                <RegisterForm onSubmit={register} loading={loading} error={error} />
              )
            }
          />
          <Route
            path="/tests"
            element={
              <ProtectedRoute>
                <TestList tests={[]} onDelete={() => {}} loading={false} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tests/create"
            element={
              <ProtectedRoute>
                <TestForm onSubmit={() => {}} loading={false} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tests/:testId"
            element={
              <ProtectedRoute>
                <TestDetail test={{ id: 0, title: '', created_by: 0, created_at: '' }} questions={[]} onDelete={() => {}} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tests/:testId/questions"
            element={
              <ProtectedRoute>
                <QuestionList questions={[]} onDelete={() => {}} loading={false} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tests/:testId/questions/add"
            element={
              <ProtectedRoute>
                <QuestionForm onSubmit={() => {}} loading={false} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/results"
            element={
              <ProtectedRoute>
                <ResultList results={[]} loading={false} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/results/:resultId"
            element={
              <ProtectedRoute>
                <ResultDetail result={{ id: 0, test_id: 0, user_id: 0, score: 0, submitted_at: '' }} />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/tests" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
