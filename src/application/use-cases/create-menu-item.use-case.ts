import type { IMenuRepository } from '../../domain/repositories/menu.repository.interface';
import type { MenuItem } from '../../domain/entities/menu.entity';

export class CreateMenuItemUseCase {
  constructor(private readonly menuRepository: IMenuRepository) {}

  async execute(item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<MenuItem> {
    return this.menuRepository.createMenuItem(item);
  }
}
