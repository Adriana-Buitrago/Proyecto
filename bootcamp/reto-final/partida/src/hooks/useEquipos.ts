import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import type { NuevoEquipo, Equipo } from '../types';

export const claves = {
  todos: ['equipos'] as const,
  detalle: (id: number) => ['equipos', id] as const,
};

export function useLista() {
  return useQuery({
    queryKey: claves.todos,
    queryFn: async () => (await api.get<Equipo[]>('/equipos')).data,
  });
}

export function useDetalle(id: number) {
  return useQuery({
    queryKey: claves.detalle(id),
    queryFn: async () => (await api.get<Equipo>(`/equipos/${id}`)).data,
  });
}

export function useCrear() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (nuevo: NuevoEquipo) => (await api.post<Equipo>('/equipos', nuevo)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: claves.todos }),
  });
}

