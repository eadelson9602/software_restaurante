export enum PedidoStatus {
  PENDIENTE = 'pendiente',
  CONFIRMADO = 'confirmado',
  EN_PREPARACION = 'en_preparacion',
  LISTO = 'listo',
  ENTREGADO = 'entregado',
  CANCELADO = 'cancelado',
}

export interface PedidoItem {
  id?: number;
  menuItemId: number;
  cantidad: number;
  precio: number;
  notas?: string;
}

export interface Pedido {
  id: number;
  userId?: number;
  mesaId?: number;
  items: PedidoItem[];
  status: PedidoStatus;
  total: number;
  notas?: string;
  reservaId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
