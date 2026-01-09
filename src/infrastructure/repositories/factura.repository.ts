import { IFacturaRepository, CreateFacturaData } from '../../domain/repositories/factura.repository.interface';
import { Factura } from '../../domain/entities/factura.entity';
import { httpClient } from '../http/http-client';

export class FacturaRepository implements IFacturaRepository {
  async createFactura(data: CreateFacturaData): Promise<Factura> {
    const factura = await httpClient.post<Factura>('/facturacion', data);
    // Normalizar valores numéricos (pueden venir como strings desde la API)
    return {
      ...factura,
      subtotal: typeof factura.subtotal === 'string' ? parseFloat(factura.subtotal) : Number(factura.subtotal) || 0,
      impuesto: typeof factura.impuesto === 'string' ? parseFloat(factura.impuesto) : Number(factura.impuesto) || 0,
      total: typeof factura.total === 'string' ? parseFloat(factura.total) : Number(factura.total) || 0,
      descuento: factura.descuento ? (typeof factura.descuento === 'string' ? parseFloat(factura.descuento) : Number(factura.descuento)) : undefined,
    };
  }
}

export const facturaRepository = new FacturaRepository();
