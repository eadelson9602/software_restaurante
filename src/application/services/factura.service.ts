import { facturaRepository } from '../../infrastructure/repositories/factura.repository';
import { CreateFacturaUseCase } from '../use-cases/create-factura.use-case';
import type { CreateFacturaData } from '../../domain/repositories/factura.repository.interface';
import type { Factura } from '../../domain/entities/factura.entity';

class FacturaService {
  private createFacturaUseCase: CreateFacturaUseCase;

  constructor() {
    this.createFacturaUseCase = new CreateFacturaUseCase(facturaRepository);
  }

  async createFactura(data: CreateFacturaData): Promise<Factura> {
    return this.createFacturaUseCase.execute(data);
  }
}

export const facturaService = new FacturaService();
