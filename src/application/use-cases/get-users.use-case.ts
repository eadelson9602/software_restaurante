import type { IAuthRepository } from '../../domain/repositories/auth.repository.interface';
import type { User } from '../../domain/entities/user.entity';

export class GetUsersUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(): Promise<User[]> {
    return this.authRepository.getUsers();
  }
}
