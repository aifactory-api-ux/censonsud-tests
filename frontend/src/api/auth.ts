import client from './client';
import { UserLogin, UserCreate, UserOut, Token } from '../types/user';

export const login = async (data: UserLogin): Promise<Token> => {
  const response = await client.post<Token>('/auth/login', data);
  return response.data;
};

export const register = async (data: UserCreate): Promise<UserOut> => {
  const response = await client.post<UserOut>('/auth/register', data);
  return response.data;
};

export const getMe = async (): Promise<UserOut> => {
  const response = await client.get<UserOut>('/auth/me');
  return response.data;
};
