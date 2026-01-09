import { create } from 'zustand';
import { reservaService } from '../../application/services/reserva.service';
import type { Reserva } from '../../domain/entities/reserva.entity';
import type { CreateReservaData } from '../../domain/repositories/reserva.repository.interface';
import type { HttpError } from '../../infrastructure/http/http-client';
import { ErrorHandler } from '../../infrastructure/http/error-handler';

interface ReservaState {
  reservas: Reserva[];
  isLoading: boolean;
  error: string | null;
  createReserva: (data: CreateReservaData) => Promise<Reserva>;
  clearError: () => void;
}

export const useReservaStore = create<ReservaState>((set) => ({
  reservas: [],
  isLoading: false,
  error: null,

  createReserva: async (data: CreateReservaData) => {
    set({ isLoading: true, error: null });
    try {
      const reserva = await reservaService.createReserva(data);
      set((state) => ({
        reservas: [...state.reservas, reserva],
        isLoading: false,
      }));
      return reserva;
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al crear reserva');
      set({
        error: processedError.message,
        isLoading: false,
      });
      throw processedError;
    }
  },

  clearError: () => set({ error: null }),
}));
