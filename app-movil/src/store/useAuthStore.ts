import { create } from 'zustand';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type {
  User,
  LoginCredentials,
  AuthTokens,
} from '../types/auth';

import * as authService from '../services/authService';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshTokens: () => Promise<string | null>;
  restoreSession: () => Promise<void>;
}

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

async function saveToken(key: string, value: string) {
  if (Platform.OS === 'web') {
    await AsyncStorage.setItem(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
}

async function getToken(key: string) {
  if (Platform.OS === 'web') {
    return AsyncStorage.getItem(key);
  }

  return SecureStore.getItemAsync(key);
}

async function deleteToken(key: string) {
  if (Platform.OS === 'web') {
    await AsyncStorage.removeItem(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (credentials) => {
    set({ isLoading: true });

    try {
      const response = await authService.login(credentials);

      const tokens: AuthTokens = {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      };

      await saveToken(ACCESS_TOKEN_KEY, tokens.accessToken);
      await saveToken(REFRESH_TOKEN_KEY, tokens.refreshToken);

      const user = await authService.getCurrentUser(tokens.accessToken);

      set({
        user,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      await deleteToken(ACCESS_TOKEN_KEY);
      await deleteToken(REFRESH_TOKEN_KEY);

      set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        isLoading: false,
      });

      throw error;
    }
  },

  logout: async () => {
    await deleteToken(ACCESS_TOKEN_KEY);
    await deleteToken(REFRESH_TOKEN_KEY);

    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  refreshTokens: async () => {
    const currentRefreshToken = get().refreshToken;

    if (!currentRefreshToken) {
      await get().logout();
      return null;
    }

    try {
      const response = await authService.refreshTokens(currentRefreshToken);

      await saveToken(ACCESS_TOKEN_KEY, response.accessToken);
      await saveToken(REFRESH_TOKEN_KEY, response.refreshToken);

      set({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });

      return response.accessToken;
    } catch (error) {
      await get().logout();
      throw error;
    }
  },

  restoreSession: async () => {
    try {
      const accessToken = await getToken(ACCESS_TOKEN_KEY);
      const refreshToken = await getToken(REFRESH_TOKEN_KEY);

      if (!accessToken || !refreshToken) {
        await get().logout();
        return;
      }

      const tokens = await authService.refreshTokens(refreshToken);

      await saveToken(ACCESS_TOKEN_KEY, tokens.accessToken);
      await saveToken(REFRESH_TOKEN_KEY, tokens.refreshToken);

      const user = await authService.getCurrentUser(tokens.accessToken);

      set({
        user,
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch {
      await get().logout();
    }
  },
}));
