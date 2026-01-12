import { describe, it, expect, vi, beforeEach } from 'vitest';
import { RegisterUseCase } from './register.use-case';
import type { IAuthRepository, RegisterData } from '../../domain/repositories/auth.repository.interface';

describe('RegisterUseCase', () => {
  let registerUseCase: RegisterUseCase;
  let mockAuthRepository: IAuthRepository;

  beforeEach(() => {
    mockAuthRepository = {
      login: vi.fn(),
      register: vi.fn(),
      getUsers: vi.fn(),
      logout: vi.fn(),
      getToken: vi.fn(),
      setToken: vi.fn(),
    };

    registerUseCase = new RegisterUseCase(mockAuthRepository);
    vi.clearAllMocks();
  });

  describe('execute', () => {
    it('debería registrar un nuevo usuario exitosamente', async () => {
      const registerData: RegisterData = {
        email: 'newuser@example.com',
        password: 'password123',
        name: 'New User',
        phone: '123456789',
        role: 'cliente',
      };

      const expectedResponse = { message: 'User registered successfully' };
      vi.mocked(mockAuthRepository.register).mockResolvedValue(expectedResponse);

      const result = await registerUseCase.execute(registerData);

      expect(mockAuthRepository.register).toHaveBeenCalledWith(registerData);
      expect(result).toEqual(expectedResponse);
    });

    it('debería propagar errores del repositorio', async () => {
      const registerData: RegisterData = {
        email: 'existing@example.com',
        password: 'password123',
        name: 'Existing User',
        phone: '123456789',
      };

      const error = new Error('User already exists');
      vi.mocked(mockAuthRepository.register).mockRejectedValue(error);

      await expect(registerUseCase.execute(registerData)).rejects.toThrow('User already exists');
    });

    it('debería manejar datos de registro sin rol', async () => {
      const registerData: RegisterData = {
        email: 'user@example.com',
        password: 'password123',
        name: 'User',
        phone: '123456789',
      };

      const expectedResponse = { message: 'User registered successfully' };
      vi.mocked(mockAuthRepository.register).mockResolvedValue(expectedResponse);

      const result = await registerUseCase.execute(registerData);

      expect(mockAuthRepository.register).toHaveBeenCalledWith(registerData);
      expect(result).toEqual(expectedResponse);
    });
  });
});
