import { IPedidoRepository, CreatePedidoData } from '../../domain/repositories/pedido.repository.interface';
import { Pedido } from '../../domain/entities/pedido.entity';
import { httpClient } from '../http/http-client';

export class PedidoRepository implements IPedidoRepository {
  async createPedido(data: CreatePedidoData): Promise<Pedido> {
    return httpClient.post<Pedido>('/pedidos', data);
  }
}

export const pedidoRepository = new PedidoRepository();
