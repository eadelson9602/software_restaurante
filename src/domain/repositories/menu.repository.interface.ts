import { MenuItem, MenuCategory } from '../entities/menu.entity';

export interface GetMenuItemsQuery {
  category?: MenuCategory;
  isAvailable?: boolean;
}

export interface IMenuRepository {
  getMenuItems(query?: GetMenuItemsQuery): Promise<MenuItem[]>;
  createMenuItem(item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<MenuItem>;
}
