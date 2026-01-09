import { IPedidoRepository, CreatePedidoData } from '../../domain/repositories/pedido.repository.interface';
import { Pedido } from '../../domain/entities/pedido.entity';
import { httpClient } from '../http/http-client';

export class PedidoRepository implements IPedidoRepository {
  async createPedido(data: CreatePedidoData): Promise<Pedido> {
    const pedido = await httpClient.post<Pedido>('/pedidos', data);
    // Normalizar valores numéricos (pueden venir como strings desde la API)
    return {
      ...pedido,
      total: typeof pedido.total === 'string' ? parseFloat(pedido.total) : Number(pedido.total) || 0,
      items: pedido.items.map(item => ({
        ...item,
        precio: typeof item.precio === 'string' ? parseFloat(item.precio) : Number(item.precio) || 0,
        cantidad: typeof item.cantidad === 'string' ? parseInt(item.cantidad) : Number(item.cantidad) || 0,
      })),
    };
  }
}

export const pedidoRepository = new PedidoRepository();
