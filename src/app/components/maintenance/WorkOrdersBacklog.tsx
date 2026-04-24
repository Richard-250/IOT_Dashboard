import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';

export function WorkOrdersBacklog() {
  const workOrders = [
    { id: 'WO-1234', asset: 'DMP-089', type: 'Critical Repair', status: 'overdue', days: 5, progress: 0 },
    { id: 'WO-1235', asset: 'EXC-007', type: 'PM Service', status: 'overdue', days: 2, progress: 20 },
    { id: 'WO-1236', asset: 'LDR-056', type: 'Inspection', status: 'due-today', days: 0, progress: 45 },
    { id: 'WO-1237', asset: 'GEN-012', type: 'PM Service', status: 'in-progress', days: -3, progress: 75 },
    { id: 'WO-1238', asset: 'DOZ-031', type: 'Repair', status: 'scheduled', days: -5, progress: 0 },
    { id: 'WO-1239', asset: 'EXC-001', type: 'PM Service', status: 'scheduled', days: -7, progress: 0 },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      overdue: 'bg-red-500',
      'due-today': 'bg-orange-500',
      'in-progress': 'bg-blue-500',
      scheduled: 'bg-gray-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  const getAgingColor = (days: number) => {
    if (days > 3) return 'text-red-500';
    if (days > 0) return 'text-orange-500';
    return 'text-gray-500';
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Work Orders Backlog</h3>
          <p className="text-sm text-gray-500">Gantt-style timeline with aging indicators</p>
        </div>
        <Button variant="outline" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Create WO
        </Button>
      </div>

      <div className="space-y-3">
        {workOrders.map((wo) => (
          <div
            key={wo.id}
            className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-sm">{wo.id}</span>
                <span className="text-sm text-gray-500">{wo.asset}</span>
                <Badge className={`${getStatusColor(wo.status)} text-white text-xs`}>
                  {wo.status.replace('-', ' ')}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">{wo.type}</span>
                {wo.days !== 0 && (
                  <span className={`text-xs ${getAgingColor(wo.days)}`}>
                    {wo.days > 0 ? `+${wo.days}d overdue` : `${Math.abs(wo.days)}d ahead`}
                  </span>
                )}
                {wo.days === 0 && (
                  <span className="text-xs text-orange-500">Due today</span>
                )}
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="relative w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${getStatusColor(wo.status)} transition-all`}
                style={{ width: `${wo.progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-gray-500">{wo.progress}% complete</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
