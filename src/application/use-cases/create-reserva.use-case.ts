import type { IReservaRepository } from '../../domain/repositories/reserva.repository.interface';
import type { CreateReservaData } from '../../domain/repositories/reserva.repository.interface';
import type { Reserva } from '../../domain/entities/reserva.entity';

export class CreateReservaUseCase {
  constructor(private readonly reservaRepository: IReservaRepository) {}

  async execute(data: CreateReservaData): Promise<Reserva> {
    return this.reservaRepository.createReserva(data);
  }
}
