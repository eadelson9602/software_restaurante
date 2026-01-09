import { create } from 'zustand';
import { menuService } from '../../application/services/menu.service';
import type { MenuItem } from '../../domain/entities/menu.entity';
import { MenuCategory } from '../../domain/entities/menu.entity';
import type { GetMenuItemsQuery } from '../../domain/repositories/menu.repository.interface';
import type { HttpError } from '../../infrastructure/http/http-client';
import { ErrorHandler } from '../../infrastructure/http/error-handler';

interface MenuState {
  items: MenuItem[];
  isLoading: boolean;
  error: string | null;
  getMenuItems: (query?: GetMenuItemsQuery) => Promise<void>;
  createMenuItem: (item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  clearError: () => void;
}

export const useMenuStore = create<MenuState>((set) => ({
  items: [],
  isLoading: false,
  error: null,

  getMenuItems: async (query?: GetMenuItemsQuery) => {
    set({ isLoading: true, error: null });
    try {
      const items = await menuService.getMenuItems(query);
      set({ items, isLoading: false });
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al obtener menú');
      set({
        error: processedError.message,
        isLoading: false,
      });
      throw processedError;
    }
  },

  createMenuItem: async (item: Omit<MenuItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    set({ isLoading: true, error: null });
    try {
      const newItem = await menuService.createMenuItem(item);
      set((state) => ({
        items: [...state.items, newItem],
        isLoading: false,
      }));
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al crear item');
      set({
        error: processedError.message,
        isLoading: false,
      });
      throw processedError;
    }
  },

  clearError: () => set({ error: null }),
}));
