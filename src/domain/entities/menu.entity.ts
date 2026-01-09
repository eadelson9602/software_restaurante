export enum MenuCategory {
  ENTRADA = 'entrada',
  PLATO_PRINCIPAL = 'plato_principal',
  POSTRE = 'postre',
  BEBIDA = 'bebida',
  COMBO = 'combo',
}

export interface MenuItem {
  id: number;
  name: string;
  description?: string;
  price: number;
  category: MenuCategory;
  imageUrl?: string;
  isAvailable: boolean;
  preparationTime?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
