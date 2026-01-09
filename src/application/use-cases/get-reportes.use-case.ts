import type { IReporteRepository } from '../../domain/repositories/reporte.repository.interface';
import type { GetReportesQuery } from '../../domain/repositories/reporte.repository.interface';
import type { Reporte } from '../../domain/entities/reporte.entity';

export class GetReportesUseCase {
  constructor(private readonly reporteRepository: IReporteRepository) {}

  async execute(query?: GetReportesQuery): Promise<Reporte> {
    return this.reporteRepository.getReportes(query);
  }
}
