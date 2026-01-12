import { describe, it, expect, vi, beforeEach } from 'vitest';
import { LoginUseCase } from './login.use-case';
import type { IAuthRepository, LoginCredentials, LoginResponse } from '../../domain/repositories/auth.repository.interface';
import { httpClient } from '../../infrastructure/http/http-client';

// Mock del httpClient
vi.mock('../../infrastructure/http/http-client', () => ({
  httpClient: {
    setToken: vi.fn(),
  },
}));

describe('LoginUseCase', () => {
  let loginUseCase: LoginUseCase;
  let mockAuthRepository: IAuthRepository;

  const mockLoginResponse: LoginResponse = {
    message: 'Login successful',
    token: 'mock-jwt-token',
    user: {
      id: 1,
      email: 'test@example.com',
      name: 'Test User',
      role: 'cliente',
    },
  };

  beforeEach(() => {
    mockAuthRepository = {
      login: vi.fn(),
      register: vi.fn(),
      getUsers: vi.fn(),
      logout: vi.fn(),
      getToken: vi.fn(),
      setToken: vi.fn(),
    };

    loginUseCase = new LoginUseCase(mockAuthRepository);
    vi.clearAllMocks();
  });

  describe('execute', () => {
    it('debería autenticar un usuario y configurar el token', async () => {
      const credentials: LoginCredentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      vi.mocked(mockAuthRepository.login).mockResolvedValue(mockLoginResponse);

      const result = await loginUseCase.execute(credentials);

      expect(mockAuthRepository.login).toHaveBeenCalledWith(credentials);
      expect(httpClient.setToken).toHaveBeenCalledWith(mockLoginResponse.token);
      expect(result).toEqual(mockLoginResponse);
    });

    it('debería propagar errores del repositorio', async () => {
      const credentials: LoginCredentials = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      const error = new Error('Invalid credentials');
      vi.mocked(mockAuthRepository.login).mockRejectedValue(error);

      await expect(loginUseCase.execute(credentials)).rejects.toThrow('Invalid credentials');
      expect(httpClient.setToken).not.toHaveBeenCalled();
    });

    it('debería manejar respuestas sin token', async () => {
      const credentials: LoginCredentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      const responseWithoutToken = {
        ...mockLoginResponse,
        token: '',
      };

      vi.mocked(mockAuthRepository.login).mockResolvedValue(responseWithoutToken);

      const result = await loginUseCase.execute(credentials);

      expect(result).toEqual(responseWithoutToken);
      expect(httpClient.setToken).toHaveBeenCalledWith('');
    });
  });
});
