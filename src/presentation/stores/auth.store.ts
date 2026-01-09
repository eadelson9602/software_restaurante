import { create } from 'zustand';
import { authService } from '../../application/services/auth.service';
import type { LoginCredentials, RegisterData } from '../../domain/repositories/auth.repository.interface';
import type { HttpError } from '../../infrastructure/http/http-client';
import { ErrorHandler } from '../../infrastructure/http/error-handler';

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  user: { id: number; email: string; name: string; role: string } | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isLoading: false,
  error: null,
  user: null,

  login: async (credentials: LoginCredentials) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.login(credentials);
      set({
        isAuthenticated: true,
        isLoading: false,
        user: response.user,
      });
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al iniciar sesión');
      set({
        error: processedError.message,
        isLoading: false,
        isAuthenticated: false,
        user: null,
      });
      throw processedError;
    }
  },

  register: async (data: RegisterData) => {
    set({ isLoading: true, error: null });
    try {
      await authService.register(data);
      set({ isLoading: false });
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al registrar usuario');
      set({
        error: processedError.message,
        isLoading: false,
      });
      throw processedError;
    }
  },

  logout: () => {
    authService.logout();
    set({ isAuthenticated: false, error: null, user: null });
  },

  clearError: () => set({ error: null }),
}));
