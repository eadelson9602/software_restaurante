import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';
import { useReporteStore } from '../stores/reporte.store';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Filter, TrendingUp, ShoppingCart, Receipt, Calendar } from 'lucide-react';

export default function ReportesPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { reporte, isLoading, error, getReportes, clearError } = useReporteStore();
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    getReportes();
  }, [isAuthenticated, navigate, getReportes]);

  const handleFilter = () => {
    getReportes({
      fechaInicio: fechaInicio || undefined,
      fechaFin: fechaFin || undefined,
    });
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
          <p className="text-muted-foreground">
            Visualiza estadísticas y métricas del restaurante
          </p>
        </div>

        {error && <ErrorAlert message={error} onClose={clearError} />}

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filtros
            </CardTitle>
            <CardDescription>
              Aplica filtros de fecha para obtener reportes específicos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fechaInicio">Fecha Inicio</Label>
                <Input
                  id="fechaInicio"
                  type="date"
                  value={fechaInicio}
                  onChange={(e) => setFechaInicio(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fechaFin">Fecha Fin</Label>
                <Input
                  id="fechaFin"
                  type="date"
                  value={fechaFin}
                  onChange={(e) => setFechaFin(e.target.value)}
                />
              </div>
            </div>
            <Button onClick={handleFilter} disabled={isLoading} className="mt-4">
              {isLoading ? 'Cargando...' : 'Aplicar Filtros'}
            </Button>
          </CardContent>
        </Card>

        {isLoading && !reporte ? (
          <LoadingSpinner />
        ) : reporte ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ventas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Ventas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total:</span>
                  <span className="text-2xl font-bold text-primary">${(Number(reporte.ventas.total) || 0).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Cantidad:</span>
                  <span className="font-semibold">{reporte.ventas.cantidad}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Promedio:</span>
                  <span className="font-semibold">${(Number(reporte.ventas.promedio) || 0).toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Pedidos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Pedidos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total:</span>
                  <span className="text-2xl font-bold">{reporte.pedidos.total}</span>
                </div>
                <Separator />
                <div className="space-y-1">
                  <p className="text-sm font-medium mb-2">Por Estado:</p>
                  {Object.entries(reporte.pedidos.porEstado).map(([estado, cantidad]) => (
                    <div key={estado} className="flex justify-between text-sm">
                      <span className="capitalize text-muted-foreground">{estado}:</span>
                      <span className="font-semibold">{cantidad}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Facturas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Facturas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total:</span>
                  <span className="text-2xl font-bold">{reporte.facturas.total}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pagadas:</span>
                  <span className="font-semibold text-green-600">{reporte.facturas.pagadas}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pendientes:</span>
                  <span className="font-semibold text-yellow-600">{reporte.facturas.pendientes}</span>
                </div>
              </CardContent>
            </Card>

            {/* Reservas */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Reservas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total:</span>
                  <span className="text-2xl font-bold">{reporte.reservas.total}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Confirmadas:</span>
                  <span className="font-semibold text-green-600">{reporte.reservas.confirmadas}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Canceladas:</span>
                  <span className="font-semibold text-red-600">{reporte.reservas.canceladas}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No hay datos de reportes disponibles.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
