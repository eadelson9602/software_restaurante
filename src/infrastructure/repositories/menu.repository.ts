import { IMenuRepository, GetMenuItemsQuery } from '../../domain/repositories/menu.repository.interface';
import { MenuItem } from '../../domain/entities/menu.entity';
import { httpClient } from '../http/http-client';

export class MenuRepository implements IMenuRepository {
  async getMenuItems(query?: GetMenuItemsQuery): Promise<MenuItem[]> {
    const params = new URLSearchParams();
    if (query?.category) params.append('category', query.category);
    if (query?.isAvailable !== undefined) params.append('isAvailable', String(query.isAvailable));
    
    const queryString = params.toString();
    const endpoint = queryString ? `/menus?${queryString}` : '/menus';
    
    return httpClient.get<MenuItem[]>(endpoint);
  }

  async createMenuItem(item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<MenuItem> {
    return httpClient.post<MenuItem>('/menus', item);
  }
}

export const menuRepository = new MenuRepository();
