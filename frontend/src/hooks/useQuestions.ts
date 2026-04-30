import { useState, useCallback } from 'react';
import { QuestionOut, QuestionCreate } from '../types/question';
import { getQuestions as getQuestionsApi, createQuestion as createQuestionApi, getQuestion as getQuestionApi, deleteQuestion as deleteQuestionApi } from '../api/questions';

export const useQuestions = () => {
  const [questions, setQuestions] = useState<QuestionOut[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getQuestions = useCallback(async (testId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getQuestionsApi(testId);
      setQuestions(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to load questions');
    } finally {
      setLoading(false);
    }
  }, []);

  const createQuestion = useCallback(async (data: QuestionCreate) => {
    setLoading(true);
    setError(null);
    try {
      const newQuestion = await createQuestionApi(data);
      setQuestions((prev) => [...prev, newQuestion]);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create question');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getQuestion = useCallback(async (id: number): Promise<QuestionOut | undefined> => {
    setLoading(true);
    setError(null);
    try {
      return await getQuestionApi(id);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to get question');
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteQuestion = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await deleteQuestionApi(id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to delete question');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { questions, loading, error, getQuestions, createQuestion, getQuestion, deleteQuestion };
};
