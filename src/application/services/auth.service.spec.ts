import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authService } from './auth.service';
import { LoginUseCase } from '../use-cases/login.use-case';
import { RegisterUseCase } from '../use-cases/register.use-case';
import { GetUsersUseCase } from '../use-cases/get-users.use-case';
import { httpClient } from '../../infrastructure/http/http-client';
import type { LoginCredentials, RegisterData, LoginResponse } from '../../domain/repositories/auth.repository.interface';
import type { User } from '../../domain/entities/user.entity';

// Mock de los casos de uso
vi.mock('../use-cases/login.use-case');
vi.mock('../use-cases/register.use-case');
vi.mock('../use-cases/get-users.use-case');
vi.mock('../../infrastructure/http/http-client', () => ({
  httpClient: {
    setToken: vi.fn(),
  },
}));

describe('AuthService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Limpiar localStorage
    localStorage.clear();
  });

  describe('login', () => {
    it('debería llamar al caso de uso de login', async () => {
      const credentials: LoginCredentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      const mockResponse: LoginResponse = {
        message: 'Login successful',
        token: 'mock-token',
        user: {
          id: 1,
          email: 'test@example.com',
          name: 'Test User',
          role: 'cliente',
        },
      };

      const mockLoginUseCase = {
        execute: vi.fn().mockResolvedValue(mockResponse),
      };

      // Reemplazar la instancia del caso de uso
      (authService as any).loginUseCase = mockLoginUseCase;

      const result = await authService.login(credentials);

      expect(mockLoginUseCase.execute).toHaveBeenCalledWith(credentials);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('register', () => {
    it('debería llamar al caso de uso de registro', async () => {
      const registerData: RegisterData = {
        email: 'newuser@example.com',
        password: 'password123',
        name: 'New User',
        phone: '123456789',
      };

      const mockResponse = { message: 'User registered successfully' };

      const mockRegisterUseCase = {
        execute: vi.fn().mockResolvedValue(mockResponse),
      };

      (authService as any).registerUseCase = mockRegisterUseCase;

      const result = await authService.register(registerData);

      expect(mockRegisterUseCase.execute).toHaveBeenCalledWith(registerData);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('getUsers', () => {
    it('debería llamar al caso de uso de obtener usuarios', async () => {
      const mockUsers: User[] = [
        {
          id: 1,
          email: 'user1@example.com',
          name: 'User 1',
          role: 'cliente',
          phone: '123456789',
        },
        {
          id: 2,
          email: 'user2@example.com',
          name: 'User 2',
          role: 'admin',
          phone: '987654321',
        },
      ];

      const mockGetUsersUseCase = {
        execute: vi.fn().mockResolvedValue(mockUsers),
      };

      (authService as any).getUsersUseCase = mockGetUsersUseCase;

      const result = await authService.getUsers();

      expect(mockGetUsersUseCase.execute).toHaveBeenCalled();
      expect(result).toEqual(mockUsers);
    });
  });

  describe('logout', () => {
    it('debería limpiar el token del httpClient', () => {
      authService.logout();

      expect(httpClient.setToken).toHaveBeenCalledWith(null);
    });
  });

  describe('isAuthenticated', () => {
    it('debería retornar false si no hay token en localStorage', () => {
      localStorage.clear();
      expect(authService.isAuthenticated()).toBe(false);
    });

    it('debería retornar true si hay token en localStorage', () => {
      localStorage.setItem('token', 'mock-token');
      expect(authService.isAuthenticated()).toBe(true);
    });

    it('debería retornar false en entorno sin window (SSR)', () => {
      const originalWindow = global.window;
      // @ts-ignore
      delete global.window;

      expect(authService.isAuthenticated()).toBe(false);

      global.window = originalWindow;
    });
  });
});
