import axios from 'axios';
import { authApi } from './authInterceptor';

import type {
  LoginCredentials,
  AuthResponse,
  RefreshResponse,
  User,
} from '../types/auth';

const AUTH_URL = 'https://dummyjson.com';

export async function login(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  const response = await axios.post<AuthResponse>(
    `${AUTH_URL}/auth/login`,
    {
      username: credentials.username,
      password: credentials.password,
      expiresInMins: 30,
    }
  );

  return response.data;
}

export async function refreshTokens(
  refreshToken: string
): Promise<RefreshResponse> {
  const response = await axios.post<RefreshResponse>(
    `${AUTH_URL}/auth/refresh`,
    {
      refreshToken,
      expiresInMins: 30,
    }
  );

  return response.data;
}

export async function getCurrentUser(
  accessToken: string
): Promise<User> {
  const response = await authApi.get<User>('/auth/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
}
