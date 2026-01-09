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
    
    const reporte = await httpClient.get<Reporte>(endpoint);
    // Normalizar valores numéricos (pueden venir como strings desde la API)
    return {
      ...reporte,
      ventas: {
        ...reporte.ventas,
        total: typeof reporte.ventas.total === 'string' ? parseFloat(reporte.ventas.total) : Number(reporte.ventas.total) || 0,
        cantidad: typeof reporte.ventas.cantidad === 'string' ? parseInt(reporte.ventas.cantidad) : Number(reporte.ventas.cantidad) || 0,
        promedio: typeof reporte.ventas.promedio === 'string' ? parseFloat(reporte.ventas.promedio) : Number(reporte.ventas.promedio) || 0,
      },
    };
  }
}

export const reporteRepository = new ReporteRepository();
