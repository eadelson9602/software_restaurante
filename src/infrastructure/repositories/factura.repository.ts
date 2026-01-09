import { IFacturaRepository, CreateFacturaData } from '../../domain/repositories/factura.repository.interface';
import { Factura } from '../../domain/entities/factura.entity';
import { httpClient } from '../http/http-client';

export class FacturaRepository implements IFacturaRepository {
  async createFactura(data: CreateFacturaData): Promise<Factura> {
    return httpClient.post<Factura>('/facturacion', data);
  }
}

export const facturaRepository = new FacturaRepository();
