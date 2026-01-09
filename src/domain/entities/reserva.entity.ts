export enum ReservaStatus {
  PENDIENTE = 'pendiente',
  CONFIRMADA = 'confirmada',
  EN_CURSO = 'en_curso',
  COMPLETADA = 'completada',
  CANCELADA = 'cancelada',
}

export interface Reserva {
  id: number;
  userId: number;
  fecha: string;
  hora: string;
  numeroPersonas: number;
  status: ReservaStatus;
  notas?: string;
  mesaId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
