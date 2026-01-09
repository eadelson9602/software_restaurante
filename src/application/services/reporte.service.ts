import { reporteRepository } from "../../infrastructure/repositories/reporte.repository";
import { GetReportesUseCase } from "../use-cases/get-reportes.use-case";
import type { GetReportesQuery } from "../../domain/repositories/reporte.repository.interface";
import type { Reporte } from "../../domain/entities/reporte.entity";

class ReporteService {
  private getReportesUseCase: GetReportesUseCase;

  constructor() {
    this.getReportesUseCase = new GetReportesUseCase(reporteRepository);
  }

  async getReportes(query?: GetReportesQuery): Promise<Reporte> {
    return this.getReportesUseCase.execute(query);
  }
}

export const reporteService = new ReporteService();
