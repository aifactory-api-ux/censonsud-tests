import client from './client';
import { UserOut } from '../types/user';

export const getUsers = async (): Promise<UserOut[]> => {
  const response = await client.get<UserOut[]>('/users');
  return response.data;
};

export const getUser = async (userId: number): Promise<UserOut> => {
  const response = await client.get<UserOut>(`/users/${userId}`);
  return response.data;
};
