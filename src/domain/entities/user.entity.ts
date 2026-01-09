export enum UserRole {
  ADMIN = 'admin',
  MESERO = 'mesero',
  COCINERO = 'cocinero',
  CAJERO = 'cajero',
  CLIENTE = 'cliente',
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  isActive: boolean;
}
