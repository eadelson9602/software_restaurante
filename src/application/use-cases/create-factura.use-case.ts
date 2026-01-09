import type { IFacturaRepository } from '../../domain/repositories/factura.repository.interface';
import type { CreateFacturaData } from '../../domain/repositories/factura.repository.interface';
import type { Factura } from '../../domain/entities/factura.entity';

export class CreateFacturaUseCase {
  constructor(private readonly facturaRepository: IFacturaRepository) {}

  async execute(data: CreateFacturaData): Promise<Factura> {
    return this.facturaRepository.createFactura(data);
  }
}
