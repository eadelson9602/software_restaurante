import { create } from 'zustand';
import { reporteService } from '../../application/services/reporte.service';
import type { Reporte } from '../../domain/entities/reporte.entity';
import type { GetReportesQuery } from '../../domain/repositories/reporte.repository.interface';
import type { HttpError } from '../../infrastructure/http/http-client';
import { ErrorHandler } from '../../infrastructure/http/error-handler';

interface ReporteState {
  reporte: Reporte | null;
  isLoading: boolean;
  error: string | null;
  getReportes: (query?: GetReportesQuery) => Promise<void>;
  clearError: () => void;
}

export const useReporteStore = create<ReporteState>((set) => ({
  reporte: null,
  isLoading: false,
  error: null,

  getReportes: async (query?: GetReportesQuery) => {
    set({ isLoading: true, error: null });
    try {
      const reporte = await reporteService.getReportes(query);
      set({ reporte, isLoading: false });
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al obtener reportes');
      set({
        error: processedError.message,
        isLoading: false,
      });
      throw processedError;
    }
  },

  clearError: () => set({ error: null }),
}));
