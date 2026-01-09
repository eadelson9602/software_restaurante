import type { IPedidoRepository } from '../../domain/repositories/pedido.repository.interface';
import type { CreatePedidoData } from '../../domain/repositories/pedido.repository.interface';
import type { Pedido } from '../../domain/entities/pedido.entity';

export class CreatePedidoUseCase {
  constructor(private readonly pedidoRepository: IPedidoRepository) {}

  async execute(data: CreatePedidoData): Promise<Pedido> {
    return this.pedidoRepository.createPedido(data);
  }
}
