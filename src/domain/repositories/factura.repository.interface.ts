import { Factura, MetodoPago } from '../entities/factura.entity';

export interface CreateFacturaData {
  pedidoId: number;
  impuesto?: number;
  descuento?: number;
  metodoPago?: MetodoPago;
}

export interface IFacturaRepository {
  createFactura(data: CreateFacturaData): Promise<Factura>;
}
