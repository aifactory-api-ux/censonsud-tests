import { useState, useCallback } from 'react';
import { TestResultOut, TestResultCreate } from '../types/result';
import { submitTestResult as submitTestResultApi, getTestResults as getTestResultsApi, getResult as getResultApi } from '../api/results';

export const useResults = () => {
  const [results, setResults] = useState<TestResultOut[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitTestResult = useCallback(async (testId: number, data: TestResultCreate) => {
    setLoading(true);
    setError(null);
    try {
      const newResult = await submitTestResultApi(testId, data);
      setResults((prev) => [...prev, newResult]);
      return newResult;
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to submit result');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getTestResults = useCallback(async (testId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTestResultsApi(testId);
      setResults(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to load results');
    } finally {
      setLoading(false);
    }
  }, []);

  const getResult = useCallback(async (id: number): Promise<TestResultOut | undefined> => {
    setLoading(true);
    setError(null);
    try {
      return await getResultApi(id);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to get result');
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, submitTestResult, getTestResults, getResult };
};
