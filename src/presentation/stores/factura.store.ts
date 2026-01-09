import { create } from 'zustand';
import { facturaService } from '../../application/services/factura.service';
import type { Factura } from '../../domain/entities/factura.entity';
import type { CreateFacturaData } from '../../domain/repositories/factura.repository.interface';
import type { HttpError } from '../../infrastructure/http/http-client';
import { ErrorHandler } from '../../infrastructure/http/error-handler';

interface FacturaState {
  facturas: Factura[];
  isLoading: boolean;
  error: string | null;
  createFactura: (data: CreateFacturaData) => Promise<Factura>;
  clearError: () => void;
}

export const useFacturaStore = create<FacturaState>((set) => ({
  facturas: [],
  isLoading: false,
  error: null,

  createFactura: async (data: CreateFacturaData) => {
    set({ isLoading: true, error: null });
    try {
      const factura = await facturaService.createFactura(data);
      set((state) => ({
        facturas: [...state.facturas, factura],
        isLoading: false,
      }));
      return factura;
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al crear factura');
      set({
        error: processedError.message,
        isLoading: false,
      });
      throw processedError;
    }
  },

  clearError: () => set({ error: null }),
}));
