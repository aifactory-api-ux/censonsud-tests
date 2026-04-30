import client from './client';
import { TestOut, TestCreate } from '../types/test';

export const getTests = async (): Promise<TestOut[]> => {
  const response = await client.get<TestOut[]>('/tests');
  return response.data;
};

export const createTest = async (data: TestCreate): Promise<TestOut> => {
  const response = await client.post<TestOut>('/tests', data);
  return response.data;
};

export const getTest = async (id: number): Promise<TestOut> => {
  const response = await client.get<TestOut>(`/tests/${id}`);
  return response.data;
};

export const deleteTest = async (id: number): Promise<void> => {
  await client.delete(`/tests/${id}`);
};
