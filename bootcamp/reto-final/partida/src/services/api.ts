import axios, { type InternalAxiosRequestConfig } from 'axios';
import { API_URL } from '../config';
import { useAuth } from '../stores/authStore';
import { refrescar } from './authService';
import { getAccessToken, getRefreshToken, saveTokens } from './tokenService';
import type { AuthTokens } from '../types';

export const api = axios.create({ baseURL: API_URL, timeout: 10000 });

// Inyecta el access token guardado en cada peticion.
api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

type ConReintento = InternalAxiosRequestConfig & { _retry?: boolean };

// Todas las solicitudes que reciban 401 comparten la misma renovacion.
let refreshEnCurso: Promise<AuthTokens> | null = null;

api.interceptors.response.use(
  (respuesta) => respuesta,
  async (error) => {
    const original = error.config as ConReintento | undefined;

    if (error.response?.status === 401 && original && !original._retry) {
      original._retry = true;

      try {
        if (!refreshEnCurso) {
          refreshEnCurso = (async () => {
            const refreshToken = await getRefreshToken();
            if (!refreshToken) {
              throw new Error('No hay refresh token disponible');
            }

            const nuevos = await refrescar(refreshToken);
            await saveTokens(nuevos);
            return nuevos;
          })().finally(() => {
            refreshEnCurso = null;
          });
        }

        const nuevos = await refreshEnCurso;
        original.headers.Authorization = `Bearer ${nuevos.accessToken}`;
        return api(original);
      } catch {
        await useAuth.getState().salir();
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);
