import { create } from 'zustand';
import { pedidoService } from '../../application/services/pedido.service';
import type { Pedido } from '../../domain/entities/pedido.entity';
import type { CreatePedidoData } from '../../domain/repositories/pedido.repository.interface';
import type { HttpError } from '../../infrastructure/http/http-client';
import { ErrorHandler } from '../../infrastructure/http/error-handler';

interface PedidoState {
  pedidos: Pedido[];
  isLoading: boolean;
  error: string | null;
  createPedido: (data: CreatePedidoData) => Promise<Pedido>;
  clearError: () => void;
}

export const usePedidoStore = create<PedidoState>((set) => ({
  pedidos: [],
  isLoading: false,
  error: null,

  createPedido: async (data: CreatePedidoData) => {
    set({ isLoading: true, error: null });
    try {
      const pedido = await pedidoService.createPedido(data);
      set((state) => ({
        pedidos: [...state.pedidos, pedido],
        isLoading: false,
      }));
      return pedido;
    } catch (error) {
      const processedError = ErrorHandler.processError(error, 'Error al crear pedido');
      set({
        error: processedError.message,
        isLoading: false,
      });
      throw processedError;
    }
  },

  clearError: () => set({ error: null }),
}));
