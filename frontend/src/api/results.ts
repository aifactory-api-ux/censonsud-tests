import client from './client';
import { TestResultOut, TestResultCreate } from '../types/result';

export const submitTestResult = async (testId: number, data: TestResultCreate): Promise<TestResultOut> => {
  const response = await client.post<TestResultOut>(`/tests/${testId}/submit`, data);
  return response.data;
};

export const getTestResults = async (testId: number): Promise<TestResultOut[]> => {
  const response = await client.get<TestResultOut[]>(`/tests/${testId}/results`);
  return response.data;
};

export const getResult = async (id: number): Promise<TestResultOut> => {
  const response = await client.get<TestResultOut>(`/results/${id}`);
  return response.data;
};
