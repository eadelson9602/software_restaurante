import { Reporte } from '../entities/reporte.entity';

export interface GetReportesQuery {
  fechaInicio?: string;
  fechaFin?: string;
}

export interface IReporteRepository {
  getReportes(query?: GetReportesQuery): Promise<Reporte>;
}
