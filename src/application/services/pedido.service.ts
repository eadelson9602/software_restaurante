import { pedidoRepository } from '../../infrastructure/repositories/pedido.repository';
import { CreatePedidoUseCase } from '../use-cases/create-pedido.use-case';
import type { CreatePedidoData } from '../../domain/repositories/pedido.repository.interface';
import type { Pedido } from '../../domain/entities/pedido.entity';

class PedidoService {
  private createPedidoUseCase: CreatePedidoUseCase;

  constructor() {
    this.createPedidoUseCase = new CreatePedidoUseCase(pedidoRepository);
  }

  async createPedido(data: CreatePedidoData): Promise<Pedido> {
    return this.createPedidoUseCase.execute(data);
  }
}

export const pedidoService = new PedidoService();
