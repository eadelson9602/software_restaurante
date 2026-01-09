import { Reserva } from '../entities/reserva.entity';

export interface CreateReservaData {
  fecha: string;
  hora: string;
  numeroPersonas: number;
  notas?: string;
  mesaId?: number;
}

export interface IReservaRepository {
  createReserva(data: CreateReservaData): Promise<Reserva>;
}
