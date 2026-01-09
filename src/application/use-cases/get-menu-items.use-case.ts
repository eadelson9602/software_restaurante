import type { IMenuRepository } from '../../domain/repositories/menu.repository.interface';
import type { GetMenuItemsQuery } from '../../domain/repositories/menu.repository.interface';
import type { MenuItem } from '../../domain/entities/menu.entity';

export class GetMenuItemsUseCase {
  constructor(private readonly menuRepository: IMenuRepository) {}

  async execute(query?: GetMenuItemsQuery): Promise<MenuItem[]> {
    return this.menuRepository.getMenuItems(query);
  }
}
