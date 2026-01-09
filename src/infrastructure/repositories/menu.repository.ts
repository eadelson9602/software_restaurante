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
    
    const items = await httpClient.get<MenuItem[]>(endpoint);
    // Normalizar precios a números (pueden venir como strings desde la API)
    return items.map(item => ({
      ...item,
      price: typeof item.price === 'string' ? parseFloat(item.price) : Number(item.price) || 0,
      preparationTime: item.preparationTime ? (typeof item.preparationTime === 'string' ? parseInt(item.preparationTime) : Number(item.preparationTime)) : undefined,
    }));
  }

  async createMenuItem(item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<MenuItem> {
    return httpClient.post<MenuItem>('/menus', item);
  }
}

export const menuRepository = new MenuRepository();
