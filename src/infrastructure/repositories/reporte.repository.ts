import { IReporteRepository, GetReportesQuery } from '../../domain/repositories/reporte.repository.interface';
import { Reporte } from '../../domain/entities/reporte.entity';
import { httpClient } from '../http/http-client';

export class ReporteRepository implements IReporteRepository {
  async getReportes(query?: GetReportesQuery): Promise<Reporte> {
    const params = new URLSearchParams();
    if (query?.fechaInicio) params.append('fechaInicio', query.fechaInicio);
    if (query?.fechaFin) params.append('fechaFin', query.fechaFin);
    
    const queryString = params.toString();
    const endpoint = queryString ? `/reportes?${queryString}` : '/reportes';
    
    return httpClient.get<Reporte>(endpoint);
  }
}

export const reporteRepository = new ReporteRepository();
