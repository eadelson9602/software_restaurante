import { IReservaRepository, CreateReservaData } from '../../domain/repositories/reserva.repository.interface';
import { Reserva } from '../../domain/entities/reserva.entity';
import { httpClient } from '../http/http-client';

export class ReservaRepository implements IReservaRepository {
  async createReserva(data: CreateReservaData): Promise<Reserva> {
    return httpClient.post<Reserva>('/reservas', data);
  }
}

export const reservaRepository = new ReservaRepository();
