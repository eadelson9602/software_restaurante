import type { User } from '../entities/user.entity';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role?: string;
  phone?: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

export interface IAuthRepository {
  login(credentials: LoginCredentials): Promise<LoginResponse>;
  register(data: RegisterData): Promise<{ message: string }>;
  getUsers(): Promise<User[]>;
  logout(): void;
  getToken(): string | null;
  setToken(token: string | null): void;
}
