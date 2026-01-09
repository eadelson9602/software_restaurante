import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';
import DashboardLayout from '../components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Utensils, ClipboardList, Calendar, BarChart3, Users, Receipt } from 'lucide-react';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  const stats = [
    { 
      title: 'Menús', 
      description: 'Gestionar', 
      icon: Utensils, 
      color: 'bg-blue-100 text-blue-600' 
    },
    { 
      title: 'Pedidos', 
      description: 'Gestionar', 
      icon: ClipboardList, 
      color: 'bg-green-100 text-green-600' 
    },
    { 
      title: 'Reservas', 
      description: 'Gestionar', 
      icon: Calendar, 
      color: 'bg-yellow-100 text-yellow-600' 
    },
    { 
      title: 'Reportes', 
      description: 'Ver', 
      icon: BarChart3, 
      color: 'bg-purple-100 text-purple-600' 
    },
    { 
      title: 'Facturación', 
      description: 'Gestionar', 
      icon: Receipt, 
      color: 'bg-orange-100 text-orange-600' 
    },
    { 
      title: 'Usuarios', 
      description: 'Gestionar', 
      icon: Users, 
      color: 'bg-indigo-100 text-indigo-600' 
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Bienvenido, {user?.name}. Gestiona tu restaurante desde aquí.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.description}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Información del Sistema</CardTitle>
            <CardDescription>
              Sistema de gestión de restaurante
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Utiliza el menú lateral para navegar entre las diferentes secciones y gestionar todos los aspectos de tu restaurante.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
