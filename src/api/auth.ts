import client from './client';
import { AuthResponse } from '../types/types.ts';

export const login = (email: string, password: string) =>
  client.post<string>('/auth/login', { email, password }, {
    responseType: 'text'
  });

export const register = (email: string, password: string, weightKg?: number, ftpWatts?: number) =>
  client.post<AuthResponse>('/auth/register', { email, password, weightKg, ftpWatts });
