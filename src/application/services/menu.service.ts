import { menuRepository } from '../../infrastructure/repositories/menu.repository';
import { GetMenuItemsUseCase } from '../use-cases/get-menu-items.use-case';
import { CreateMenuItemUseCase } from '../use-cases/create-menu-item.use-case';
import type { GetMenuItemsQuery } from '../../domain/repositories/menu.repository.interface';
import type { MenuItem } from '../../domain/entities/menu.entity';

class MenuService {
  private getMenuItemsUseCase: GetMenuItemsUseCase;
  private createMenuItemUseCase: CreateMenuItemUseCase;

  constructor() {
    this.getMenuItemsUseCase = new GetMenuItemsUseCase(menuRepository);
    this.createMenuItemUseCase = new CreateMenuItemUseCase(menuRepository);
  }

  async getMenuItems(query?: GetMenuItemsQuery): Promise<MenuItem[]> {
    return this.getMenuItemsUseCase.execute(query);
  }

  async createMenuItem(item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<MenuItem> {
    return this.createMenuItemUseCase.execute(item);
  }
}

export const menuService = new MenuService();
