import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';

type AuthRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const AUTH_URL = 'https://dummyjson.com';

export const authApi = axios.create({
  baseURL: AUTH_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let getAccessToken: (() => string | null) | null = null;
let refreshHandler: (() => Promise<string | null>) | null = null;
let refreshPromise: Promise<string | null> | null = null;

export function configureAuthApi(
  tokenGetter: () => string | null,
  tokenRefresher: () => Promise<string | null>
) {
  getAccessToken = tokenGetter;
  refreshHandler = tokenRefresher;
}

authApi.interceptors.request.use((config) => {
  const token = getAccessToken?.();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AuthRequestConfig | undefined;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const url = originalRequest.url ?? '';

    if (
      originalRequest._retry ||
      url.includes('/auth/login') ||
      url.includes('/auth/refresh')
    ) {
      return Promise.reject(error);
    }

    if (!refreshHandler) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshHandler().finally(() => {
          refreshPromise = null;
        });
      }

      const newToken = await refreshPromise;

      if (!newToken) {
        return Promise.reject(error);
      }

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return authApi(originalRequest);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  }
);
