import type { IAuthRepository } from '../../domain/repositories/auth.repository.interface';
import type { LoginCredentials, LoginResponse } from '../../domain/repositories/auth.repository.interface';
import { httpClient } from '../../infrastructure/http/http-client';

export class LoginUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await this.authRepository.login(credentials);
    httpClient.setToken(response.token);
    return response;
  }
}
