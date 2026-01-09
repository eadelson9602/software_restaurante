import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';
import { useFacturaStore } from '../stores/factura.store';
import { usePedidoStore } from '../stores/pedido.store';
import { FacturaStatus, MetodoPago } from '../../domain/entities/factura.entity';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Plus, Receipt, CreditCard, Wallet, Banknote } from 'lucide-react';

export default function FacturacionPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { facturas, isLoading, error, createFactura, clearError } = useFacturaStore();
  const { pedidos } = usePedidoStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    pedidoId: '',
    metodoPago: MetodoPago.EFECTIVO,
    descuento: '',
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
      await createFactura({
        pedidoId: parseInt(formData.pedidoId),
        metodoPago: formData.metodoPago,
        descuento: formData.descuento ? parseFloat(formData.descuento) : undefined,
      });
      setShowForm(false);
      setFormData({
        pedidoId: '',
        metodoPago: MetodoPago.EFECTIVO,
        descuento: '',
      });
    } catch (err) {
      // Error manejado en el store
    }
  };

  const getStatusLabel = (status: FacturaStatus) => {
    const labels: Record<FacturaStatus, string> = {
      [FacturaStatus.PENDIENTE]: 'Pendiente',
      [FacturaStatus.PAGADA]: 'Pagada',
      [FacturaStatus.CANCELADA]: 'Cancelada',
    };
    return labels[status];
  };

  const getStatusVariant = (status: FacturaStatus): "default" | "secondary" | "destructive" | "success" | "warning" => {
    if (status === FacturaStatus.PAGADA) return 'success';
    if (status === FacturaStatus.CANCELADA) return 'destructive';
    return 'warning';
  };

  const getMetodoPagoLabel = (metodo: MetodoPago) => {
    const labels: Record<MetodoPago, string> = {
      [MetodoPago.EFECTIVO]: 'Efectivo',
      [MetodoPago.TARJETA]: 'Tarjeta',
      [MetodoPago.TRANSFERENCIA]: 'Transferencia',
    };
    return labels[metodo];
  };

  const getMetodoPagoIcon = (metodo: MetodoPago) => {
    switch (metodo) {
      case MetodoPago.EFECTIVO:
        return <Banknote className="h-4 w-4" />;
      case MetodoPago.TARJETA:
        return <CreditCard className="h-4 w-4" />;
      case MetodoPago.TRANSFERENCIA:
        return <Wallet className="h-4 w-4" />;
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Facturación</h1>
            <p className="text-muted-foreground">
              Gestiona las facturas y métodos de pago
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancelar' : 'Nueva Factura'}
          </Button>
        </div>

        {error && <ErrorAlert message={error} onClose={clearError} />}

        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>Nueva Factura</CardTitle>
              <CardDescription>
                Crea una factura a partir de un pedido existente
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pedidoId">Pedido *</Label>
                  <Select
                    value={formData.pedidoId}
                    onValueChange={(value) => setFormData({ ...formData, pedidoId: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un pedido" />
                    </SelectTrigger>
                    <SelectContent>
                      {pedidos.map((pedido) => (
                        <SelectItem key={pedido.id} value={pedido.id.toString()}>
                          Pedido #{pedido.id} - ${(Number(pedido.total) || 0).toFixed(2)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="metodoPago">Método de Pago</Label>
                  <Select
                    value={formData.metodoPago}
                    onValueChange={(value) => setFormData({ ...formData, metodoPago: value as MetodoPago })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(MetodoPago).map((metodo) => (
                        <SelectItem key={metodo} value={metodo}>
                          {getMetodoPagoLabel(metodo)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descuento">Descuento (opcional)</Label>
                  <Input
                    id="descuento"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.descuento}
                    onChange={(e) => setFormData({ ...formData, descuento: e.target.value })}
                  />
                </div>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Creando...' : 'Crear Factura'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading && facturas.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facturas.map((factura) => (
              <Card key={factura.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Receipt className="h-5 w-5" />
                        Factura #{factura.numeroFactura}
                      </CardTitle>
                      <CardDescription>Pedido #{factura.pedidoId}</CardDescription>
                    </div>
                    <Badge variant={getStatusVariant(factura.status)}>
                      {getStatusLabel(factura.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Separator className="my-4" />
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="font-medium">${(Number(factura.subtotal) || 0).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Impuesto:</span>
                      <span className="font-medium">${(Number(factura.impuesto) || 0).toFixed(2)}</span>
                    </div>
                    {factura.descuento && (
                      <div className="flex justify-between text-sm text-destructive">
                        <span>Descuento:</span>
                        <span>-${(Number(factura.descuento) || 0).toFixed(2)}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-lg font-semibold">Total:</span>
                      <span className="text-2xl font-bold text-primary">${(Number(factura.total) || 0).toFixed(2)}</span>
                    </div>
                    {factura.metodoPago && (
                      <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
                      {getMetodoPagoIcon(factura.metodoPago)}
                      <span>{getMetodoPagoLabel(factura.metodoPago)}</span>
                    </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {facturas.length === 0 && !isLoading && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No hay facturas. Crea una para comenzar.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
