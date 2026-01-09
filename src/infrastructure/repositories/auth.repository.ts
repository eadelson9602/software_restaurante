import { IAuthRepository, LoginCredentials, RegisterData, LoginResponse } from '../../domain/repositories/auth.repository.interface';
import type { User } from '../../domain/entities/user.entity';
import { httpClient } from '../http/http-client';

export class AuthRepository implements IAuthRepository {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await httpClient.post<LoginResponse>('/auth/login', credentials);
    httpClient.setToken(response.token);
    return response;
  }

  async register(data: RegisterData): Promise<{ message: string }> {
    return httpClient.post<{ message: string }>('/auth/register', data);
  }

  async getUsers(): Promise<User[]> {
    return httpClient.get<User[]>('/auth/users');
  }

  logout(): void {
    httpClient.setToken(null);
  }

  getToken(): string | null {
    return httpClient['getToken']();
  }

  setToken(token: string | null): void {
    httpClient.setToken(token);
  }
}

export const authRepository = new AuthRepository();
