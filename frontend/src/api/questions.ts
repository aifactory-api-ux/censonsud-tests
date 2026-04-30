import client from './client';
import { QuestionOut, QuestionCreate } from '../types/question';

export const getQuestions = async (testId: number): Promise<QuestionOut[]> => {
  const response = await client.get<QuestionOut[]>(`/tests/${testId}/questions`);
  return response.data;
};

export const createQuestion = async (data: QuestionCreate): Promise<QuestionOut> => {
  const response = await client.post<QuestionOut>(`/tests/${data.test_id}/questions`, data);
  return response.data;
};

export const getQuestion = async (id: number): Promise<QuestionOut> => {
  const response = await client.get<QuestionOut>(`/questions/${id}`);
  return response.data;
};

export const deleteQuestion = async (id: number): Promise<void> => {
  await client.delete(`/questions/${id}`);
};
