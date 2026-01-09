import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';
import { useMenuStore } from '../stores/menu.store';
import { MenuCategory, type MenuItem } from '../../domain/entities/menu.entity';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Utensils } from 'lucide-react';

export default function MenusPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { items, isLoading, error, getMenuItems, createMenuItem, clearError } = useMenuStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: MenuCategory.PLATO_PRINCIPAL,
    isAvailable: true,
    preparationTime: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    getMenuItems();
  }, [isAuthenticated, navigate, getMenuItems]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      await createMenuItem({
        name: formData.name,
        description: formData.description || undefined,
        price: parseFloat(formData.price),
        category: formData.category,
        isAvailable: formData.isAvailable,
        preparationTime: formData.preparationTime ? parseInt(formData.preparationTime) : undefined,
      });
      setShowForm(false);
      setFormData({
        name: '',
        description: '',
        price: '',
        category: MenuCategory.PLATO_PRINCIPAL,
        isAvailable: true,
        preparationTime: '',
      });
    } catch (err) {
      // Error manejado en el store
    }
  };

  const getCategoryLabel = (category: MenuCategory) => {
    const labels: Record<MenuCategory, string> = {
      [MenuCategory.ENTRADA]: 'Entrada',
      [MenuCategory.PLATO_PRINCIPAL]: 'Plato Principal',
      [MenuCategory.POSTRE]: 'Postre',
      [MenuCategory.BEBIDA]: 'Bebida',
      [MenuCategory.COMBO]: 'Combo',
    };
    return labels[category];
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Menús</h1>
            <p className="text-muted-foreground">
              Administra los items del menú de tu restaurante
            </p>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancelar' : 'Agregar Item'}
          </Button>
        </div>

        {error && <ErrorAlert message={error} onClose={clearError} />}

        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>Nuevo Item del Menú</CardTitle>
              <CardDescription>
                Completa la información para agregar un nuevo item al menú
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre *</Label>
                    <Input
                      id="name"
                      required
                      placeholder="Ej: Pollo a la Plancha"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Precio *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      required
                      placeholder="0.00"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea
                    id="description"
                    placeholder="Descripción del plato..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value as MenuCategory })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(MenuCategory).map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {getCategoryLabel(cat)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preparationTime">Tiempo de preparación (min)</Label>
                    <Input
                      id="preparationTime"
                      type="number"
                      placeholder="30"
                      value={formData.preparationTime}
                      onChange={(e) => setFormData({ ...formData, preparationTime: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isAvailable"
                    checked={formData.isAvailable}
                    onCheckedChange={(checked) => setFormData({ ...formData, isAvailable: checked as boolean })}
                  />
                  <Label htmlFor="isAvailable" className="cursor-pointer">
                    Disponible
                  </Label>
                </div>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Guardando...' : 'Guardar Item'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading && items.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <Badge variant={item.isAvailable ? 'success' : 'destructive'}>
                      {item.isAvailable ? 'Disponible' : 'No disponible'}
                    </Badge>
                  </div>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div className="space-y-1">
                      <Badge variant="outline">{getCategoryLabel(item.category)}</Badge>
                      {item.preparationTime && (
                        <p className="text-xs text-muted-foreground flex items-center">
                          <Utensils className="mr-1 h-3 w-3" />
                          {item.preparationTime} min
                        </p>
                      )}
                    </div>
                    <p className="text-2xl font-bold text-primary">${(Number(item.price) || 0).toFixed(2)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {items.length === 0 && !isLoading && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No hay items en el menú. Agrega uno para comenzar.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
