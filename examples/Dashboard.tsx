import React from 'react';
import { Card, Button, Badge, Input } from '../src/components';

/**
 * Ejemplo de Dashboard con métricas y estadísticas
 * 
 * Muestra:
 * - Cards con métricas
 * - Badges para estados
 * - Layout con grid
 * - Búsqueda y acciones
 */

export const Dashboard: React.FC = () => {
  return (
    <div className="container py-xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-xl">
        <div>
          <h1 className="text-4xl font-bold mb-sm">Dashboard</h1>
          <p className="text-muted">Bienvenido de vuelta, aquí está tu resumen</p>
        </div>
        <Button variant="primary" size="md">
          Nuevo Reporte
        </Button>
      </div>

      {/* Búsqueda */}
      <div className="mb-xl">
        <Input 
          type="search" 
          placeholder="Buscar usuarios, reportes, métricas..."
        />
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md mb-xl">
        <Card padding="md" shadow>
          <div className="flex justify-between items-start mb-sm">
            <div>
              <p className="text-sm text-muted">Usuarios Activos</p>
              <h3 className="text-3xl font-bold mt-xs">2,458</h3>
            </div>
            <Badge variant="success">+12%</Badge>
          </div>
          <p className="text-xs text-muted">vs. mes anterior</p>
        </Card>

        <Card padding="md" shadow>
          <div className="flex justify-between items-start mb-sm">
            <div>
              <p className="text-sm text-muted">Ingresos</p>
              <h3 className="text-3xl font-bold mt-xs">$45.2k</h3>
            </div>
            <Badge variant="success">+8%</Badge>
          </div>
          <p className="text-xs text-muted">vs. mes anterior</p>
        </Card>

        <Card padding="md" shadow>
          <div className="flex justify-between items-start mb-sm">
            <div>
              <p className="text-sm text-muted">Conversión</p>
              <h3 className="text-3xl font-bold mt-xs">3.2%</h3>
            </div>
            <Badge variant="danger">-2%</Badge>
          </div>
          <p className="text-xs text-muted">vs. mes anterior</p>
        </Card>

        <Card padding="md" shadow>
          <div className="flex justify-between items-start mb-sm">
            <div>
              <p className="text-sm text-muted">Tickets Abiertos</p>
              <h3 className="text-3xl font-bold mt-xs">24</h3>
            </div>
            <Badge variant="warning">Acción req.</Badge>
          </div>
          <p className="text-xs text-muted">Requieren atención</p>
        </Card>
      </div>

      {/* Sección de datos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Actividad reciente */}
        <div className="lg:col-span-2">
          <Card padding="lg" shadow>
            <div className="flex justify-between items-center mb-lg">
              <h2 className="text-2xl font-bold">Actividad Reciente</h2>
              <Button variant="ghost" size="sm">Ver todo</Button>
            </div>

            <div className="flex flex-col gap-md">
              {[
                { user: 'María García', action: 'completó una compra', time: 'Hace 5 min', status: 'success' },
                { user: 'Juan Pérez', action: 'abrió un ticket', time: 'Hace 12 min', status: 'warning' },
                { user: 'Ana Martínez', action: 'se registró', time: 'Hace 23 min', status: 'info' },
                { user: 'Carlos López', action: 'dejó una reseña', time: 'Hace 1 hora', status: 'primary' },
              ].map((activity, idx) => (
                <div key={idx} className="flex justify-between items-center p-md border rounded-md">
                  <div>
                    <p className="font-medium">{activity.user}</p>
                    <p className="text-sm text-muted">{activity.action}</p>
                  </div>
                  <div className="flex items-center gap-sm">
                    <Badge variant={activity.status as any} size="sm">
                      {activity.time}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Panel lateral */}
        <div className="flex flex-col gap-lg">
          {/* Tareas pendientes */}
          <Card padding="md" shadow>
            <h3 className="text-xl font-bold mb-md">Tareas Pendientes</h3>
            
            <div className="flex flex-col gap-sm">
              <div className="flex items-center gap-sm">
                <input type="checkbox" />
                <span className="text-sm">Revisar reportes Q1</span>
              </div>
              <div className="flex items-center gap-sm">
                <input type="checkbox" />
                <span className="text-sm">Actualizar documentación</span>
              </div>
              <div className="flex items-center gap-sm">
                <input type="checkbox" defaultChecked />
                <span className="text-sm line-through text-muted">Llamada con equipo</span>
              </div>
            </div>

            <Button variant="ghost" size="sm" fullWidth className="mt-md">
              + Agregar tarea
            </Button>
          </Card>

          {/* Acciones rápidas */}
          <Card padding="md" shadow>
            <h3 className="text-xl font-bold mb-md">Acciones Rápidas</h3>
            
            <div className="flex flex-col gap-sm">
              <Button variant="primary" size="sm" fullWidth>
                Crear Usuario
              </Button>
              <Button variant="secondary" size="sm" fullWidth>
                Exportar Datos
              </Button>
              <Button variant="ghost" size="sm" fullWidth>
                Ver Reportes
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
