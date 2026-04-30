import { useState, useCallback } from 'react';
import { TestOut, TestCreate } from '../types/test';
import { getTests as getTestsApi, createTest as createTestApi, getTest as getTestApi, deleteTest as deleteTestApi } from '../api/tests';

export const useTests = () => {
  const [tests, setTests] = useState<TestOut[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getTests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTestsApi();
      setTests(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to load tests');
    } finally {
      setLoading(false);
    }
  }, []);

  const createTest = useCallback(async (data: TestCreate) => {
    setLoading(true);
    setError(null);
    try {
      const newTest = await createTestApi(data);
      setTests((prev) => [...prev, newTest]);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create test');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getTest = useCallback(async (id: number): Promise<TestOut | undefined> => {
    setLoading(true);
    setError(null);
    try {
      return await getTestApi(id);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to get test');
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTest = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await deleteTestApi(id);
      setTests((prev) => prev.filter((t) => t.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to delete test');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { tests, loading, error, getTests, createTest, getTest, deleteTest };
};
