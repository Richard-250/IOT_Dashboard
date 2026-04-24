import { AlertCircle, TrendingDown, Wrench, Package } from 'lucide-react';
import { Card } from '../ui/card';

export function MaintenanceKPIs() {
  const kpis = [
    {
      label: 'Overdue PMs',
      value: '7',
      change: '-3',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-red-500'
    },
    {
      label: 'RUL Risked Assets',
      value: '12',
      subtitle: 'Within 30 days',
      change: '+2',
      trend: 'up',
      icon: TrendingDown,
      color: 'text-orange-500'
    },
    {
      label: 'Avg Wrench Time',
      value: '68.5%',
      change: '+5.2%',
      trend: 'up',
      icon: Wrench,
      color: 'text-blue-500'
    },
    {
      label: 'Parts SLA',
      value: '92.3%',
      change: '+2.1%',
      trend: 'up',
      icon: Package,
      color: 'text-green-500'
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {kpis.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <Card key={index} className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
            <div className="flex items-start justify-between mb-2">
              <div className={`p-2 rounded-lg bg-opacity-10 ${kpi.color}`}>
                <Icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              {kpi.change && (
                <span className={`text-xs ${
                  kpi.trend === 'down' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {kpi.change}
                </span>
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl">{kpi.value}</span>
              </div>
              <p className="text-xs text-gray-500">{kpi.label}</p>
              {kpi.subtitle && (
                <p className="text-xs text-gray-400">{kpi.subtitle}</p>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
