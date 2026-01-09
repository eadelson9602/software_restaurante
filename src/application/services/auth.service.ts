import { authRepository } from '../../infrastructure/repositories/auth.repository';
import { LoginUseCase } from '../use-cases/login.use-case';
import { RegisterUseCase } from '../use-cases/register.use-case';
import { GetUsersUseCase } from '../use-cases/get-users.use-case';
import type { LoginCredentials, RegisterData, LoginResponse } from '../../domain/repositories/auth.repository.interface';
import type { User } from '../../domain/entities/user.entity';
import { httpClient } from '../../infrastructure/http/http-client';

class AuthService {
  private loginUseCase: LoginUseCase;
  private registerUseCase: RegisterUseCase;
  private getUsersUseCase: GetUsersUseCase;

  constructor() {
    this.loginUseCase = new LoginUseCase(authRepository);
    this.registerUseCase = new RegisterUseCase(authRepository);
    this.getUsersUseCase = new GetUsersUseCase(authRepository);
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    return this.loginUseCase.execute(credentials);
  }

  async register(data: RegisterData): Promise<{ message: string }> {
    return this.registerUseCase.execute(data);
  }

  async getUsers(): Promise<User[]> {
    return this.getUsersUseCase.execute();
  }

  logout() {
    httpClient.setToken(null);
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('token');
  }
}

export const authService = new AuthService();
