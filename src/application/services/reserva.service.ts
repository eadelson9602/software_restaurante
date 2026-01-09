import { reservaRepository } from '../../infrastructure/repositories/reserva.repository';
import { CreateReservaUseCase } from '../use-cases/create-reserva.use-case';
import type { CreateReservaData } from '../../domain/repositories/reserva.repository.interface';
import type { Reserva } from '../../domain/entities/reserva.entity';

class ReservaService {
  private createReservaUseCase: CreateReservaUseCase;

  constructor() {
    this.createReservaUseCase = new CreateReservaUseCase(reservaRepository);
  }

  async createReserva(data: CreateReservaData): Promise<Reserva> {
    return this.createReservaUseCase.execute(data);
  }
}

export const reservaService = new ReservaService();
