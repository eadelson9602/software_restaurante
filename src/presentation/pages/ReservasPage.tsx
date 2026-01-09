import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';
import { useReservaStore } from '../stores/reserva.store';
import { ReservaStatus } from '../../domain/entities/reserva.entity';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Calendar, Users, Clock } from 'lucide-react';

export default function ReservasPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { reservas, isLoading, error, createReserva, clearError } = useReservaStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fecha: '',
    hora: '',
    numeroPersonas: '',
    notas: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      await createReserva({
        fecha: formData.fecha,
        hora: formData.hora,
        numeroPersonas: parseInt(formData.numeroPersonas),
        notas: formData.notas || undefined,
      });
      setShowForm(false);
      setFormData({
        fecha: '',
        hora: '',
        numeroPersonas: '',
        notas: '',
      });
    } catch (err) {
      // Error manejado en el store
    }
  };

  const getStatusLabel = (status: ReservaStatus) => {
    const labels: Record<ReservaStatus, string> = {
      [ReservaStatus.PENDIENTE]: 'Pendiente',
      [ReservaStatus.CONFIRMADA]: 'Confirmada',
      [ReservaStatus.EN_CURSO]: 'En Curso',
      [ReservaStatus.COMPLETADA]: 'Completada',
      [ReservaStatus.CANCELADA]: 'Cancelada',
    };
    return labels[status];
  };

  const getStatusVariant = (status: ReservaStatus): "default" | "secondary" | "destructive" | "success" | "warning" => {
    if (status === ReservaStatus.COMPLETADA) return 'success';
    if (status === ReservaStatus.CANCELADA) return 'destructive';
    return 'warning';
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Reservas</h1>
            <p className="text-muted-foreground">
              Administra las reservas del restaurante
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancelar' : 'Nueva Reserva'}
          </Button>
        </div>

        {error && <ErrorAlert message={error} onClose={clearError} />}

        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>Nueva Reserva</CardTitle>
              <CardDescription>
                Completa la información para crear una nueva reserva
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fecha">Fecha *</Label>
                    <Input
                      id="fecha"
                      type="date"
                      required
                      value={formData.fecha}
                      onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hora">Hora *</Label>
                    <Input
                      id="hora"
                      type="time"
                      required
                      value={formData.hora}
                      onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numeroPersonas">Número de Personas *</Label>
                  <Input
                    id="numeroPersonas"
                    type="number"
                    min="1"
                    required
                    value={formData.numeroPersonas}
                    onChange={(e) => setFormData({ ...formData, numeroPersonas: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notas">Notas</Label>
                  <Textarea
                    id="notas"
                    placeholder="Notas adicionales sobre la reserva..."
                    value={formData.notas}
                    onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                  />
                </div>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Creando...' : 'Crear Reserva'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading && reservas.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reservas.map((reserva) => (
              <Card key={reserva.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Reserva #{reserva.id}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Calendar className="h-3 w-3" />
                        {reserva.fecha} a las {reserva.hora}
                      </CardDescription>
                    </div>
                    <Badge variant={getStatusVariant(reserva.status)}>
                      {getStatusLabel(reserva.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Personas:</span>
                    <span>{reserva.numeroPersonas}</span>
                  </div>
                  {reserva.notas && (
                    <div className="pt-2 border-t">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Notas:</span> {reserva.notas}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {reservas.length === 0 && !isLoading && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No hay reservas. Crea una para comenzar.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
