import { PedidoStatus } from './pedido.entity';

export interface VentasReporte {
  total: number;
  cantidad: number;
  promedio: number;
}

export interface PedidosReporte {
  total: number;
  porEstado: Record<PedidoStatus, number>;
}

export interface FacturasReporte {
  total: number;
  pagadas: number;
  pendientes: number;
}

export interface ReservasReporte {
  total: number;
  confirmadas: number;
  canceladas: number;
}

export interface Reporte {
  ventas: VentasReporte;
  pedidos: PedidosReporte;
  facturas: FacturasReporte;
  reservas: ReservasReporte;
}
