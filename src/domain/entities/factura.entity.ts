export enum FacturaStatus {
  PENDIENTE = 'pendiente',
  PAGADA = 'pagada',
  CANCELADA = 'cancelada',
}

export enum MetodoPago {
  EFECTIVO = 'efectivo',
  TARJETA = 'tarjeta',
  TRANSFERENCIA = 'transferencia',
}

export interface Factura {
  id: number;
  pedidoId: number;
  numeroFactura: string;
  subtotal: number;
  impuesto: number;
  descuento?: number;
  total: number;
  status: FacturaStatus;
  metodoPago?: MetodoPago;
  fechaPago?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
