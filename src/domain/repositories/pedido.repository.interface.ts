import { Pedido, PedidoItem } from '../entities/pedido.entity';

export interface CreatePedidoData {
  items: Omit<PedidoItem, 'id' | 'precio'>[];
  mesaId?: number;
  notas?: string;
  reservaId?: number;
}

export interface IPedidoRepository {
  createPedido(data: CreatePedidoData): Promise<Pedido>;
}
