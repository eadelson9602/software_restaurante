import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';
import { usePedidoStore } from '../stores/pedido.store';
import { useMenuStore } from '../stores/menu.store';
import { PedidoStatus } from '../../domain/entities/pedido.entity';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, X, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PedidosPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { pedidos, isLoading, error, createPedido, clearError } = usePedidoStore();
  const { items: menuItems, getMenuItems } = useMenuStore();
  const [showForm, setShowForm] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Array<{ menuItemId: number; cantidad: number }>>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    getMenuItems({ isAvailable: true });
  }, [isAuthenticated, navigate, getMenuItems]);

  const handleAddItem = (menuItemId: number) => {
    const existing = selectedItems.find((item) => item.menuItemId === menuItemId);
    if (existing) {
      setSelectedItems(
        selectedItems.map((item) =>
          item.menuItemId === menuItemId ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      );
    } else {
      setSelectedItems([...selectedItems, { menuItemId, cantidad: 1 }]);
    }
  };

  const handleRemoveItem = (menuItemId: number) => {
    setSelectedItems(selectedItems.filter((item) => item.menuItemId !== menuItemId));
  };

  const handleUpdateQuantity = (menuItemId: number, cantidad: number) => {
    if (cantidad <= 0) {
      handleRemoveItem(menuItemId);
      return;
    }
    setSelectedItems(
      selectedItems.map((item) => (item.menuItemId === menuItemId ? { ...item, cantidad } : item))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    if (selectedItems.length === 0) {
      return;
    }
    try {
      await createPedido({
        items: selectedItems.map((item) => ({
          menuItemId: item.menuItemId,
          cantidad: item.cantidad,
        })),
      });
      setShowForm(false);
      setSelectedItems([]);
    } catch (err) {
      // Error manejado en el store
    }
  };

  const getStatusLabel = (status: PedidoStatus) => {
    const labels: Record<PedidoStatus, string> = {
      [PedidoStatus.PENDIENTE]: 'Pendiente',
      [PedidoStatus.CONFIRMADO]: 'Confirmado',
      [PedidoStatus.EN_PREPARACION]: 'En Preparación',
      [PedidoStatus.LISTO]: 'Listo',
      [PedidoStatus.ENTREGADO]: 'Entregado',
      [PedidoStatus.CANCELADO]: 'Cancelado',
    };
    return labels[status];
  };

  const getStatusVariant = (status: PedidoStatus): "default" | "secondary" | "destructive" | "success" | "warning" => {
    if (status === PedidoStatus.ENTREGADO) return 'success';
    if (status === PedidoStatus.CANCELADO) return 'destructive';
    return 'warning';
  };

  const totalSelected = selectedItems.reduce((sum, selected) => {
    const menuItem = menuItems.find((item) => item.id === selected.menuItemId);
    return sum + (menuItem?.price || 0) * selected.cantidad;
  }, 0);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Pedidos</h1>
            <p className="text-muted-foreground">
              Crea y gestiona los pedidos del restaurante
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancelar' : 'Nuevo Pedido'}
          </Button>
        </div>

        {error && <ErrorAlert message={error} onClose={clearError} />}

        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>Nuevo Pedido</CardTitle>
              <CardDescription>
                Selecciona los items del menú para crear un nuevo pedido
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Items del Menú Disponibles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto p-2 border rounded-md">
                    {menuItems.map((item) => (
                      <Card key={item.id} className="p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-xs text-muted-foreground">${(Number(item.price) || 0).toFixed(2)}</p>
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => handleAddItem(item.id)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {selectedItems.length > 0 && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium">Items Seleccionados</h3>
                      <div className="space-y-2">
                        {selectedItems.map((selected) => {
                          const menuItem = menuItems.find((item) => item.id === selected.menuItemId);
                          if (!menuItem) return null;
                          return (
                            <Card key={selected.menuItemId} className="p-3">
                              <div className="flex items-center justify-between">
                                <span className="flex-1 font-medium">{menuItem.name}</span>
                                <div className="flex items-center space-x-2">
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => handleUpdateQuantity(selected.menuItemId, selected.cantidad - 1)}
                                  >
                                    <Minus className="h-3 w-3" />
                                  </Button>
                                  <span className="w-8 text-center font-medium">{selected.cantidad}</span>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => handleUpdateQuantity(selected.menuItemId, selected.cantidad + 1)}
                                  >
                                    <Plus className="h-3 w-3" />
                                  </Button>
                                  <span className="ml-4 font-bold text-primary w-20 text-right">
                                    ${((Number(menuItem.price) || 0) * selected.cantidad).toFixed(2)}
                                  </span>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive"
                                    onClick={() => handleRemoveItem(selected.menuItemId)}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                      <Separator />
                      <div className="flex justify-between items-center p-3 bg-muted rounded-md">
                        <span className="text-lg font-semibold">Total:</span>
                        <span className="text-2xl font-bold text-primary">${totalSelected.toFixed(2)}</span>
                      </div>
                    </div>
                  </>
                )}

                <Button type="submit" disabled={isLoading || selectedItems.length === 0} className="w-full">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  {isLoading ? 'Creando...' : 'Crear Pedido'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading && pedidos.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <div className="space-y-4">
            {pedidos.map((pedido) => (
              <Card key={pedido.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Pedido #{pedido.id}</CardTitle>
                      <CardDescription>
                        {pedido.createdAt ? new Date(pedido.createdAt).toLocaleString() : 'Fecha no disponible'}
                      </CardDescription>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge variant={getStatusVariant(pedido.status)}>
                        {getStatusLabel(pedido.status)}
                      </Badge>
                      <p className="text-2xl font-bold text-primary">${(Number(pedido.total) || 0).toFixed(2)}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Separator className="my-4" />
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Items:</p>
                    <ul className="space-y-1">
                      {pedido.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex justify-between">
                          <span>{item.cantidad}x Item #{item.menuItemId}</span>
                          <span>${(Number(item.precio) || 0).toFixed(2)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {pedidos.length === 0 && !isLoading && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No hay pedidos. Crea uno para comenzar.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
