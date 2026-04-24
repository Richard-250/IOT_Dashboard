import { Activity, TrendingUp, Clock, FileText, AlertTriangle } from 'lucide-react';
import { Card } from './ui/card';

export function HeaderKPIs() {
  const kpis = [
    {
      label: 'Active Assets',
      value: '247',
      total: '/ 285',
      change: '+12',
      trend: 'up',
      icon: Activity,
      color: 'text-green-500'
    },
    {
      label: 'Utilization',
      value: '73.4%',
      change: '+2.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-500'
    },
    {
      label: 'Downtime',
      value: '142.5',
      unit: 'hrs',
      change: '-18 hrs',
      trend: 'down',
      icon: Clock,
      color: 'text-orange-500'
    },
    {
      label: 'Open Work Orders',
      value: '38',
      change: '+5',
      trend: 'up',
      icon: FileText,
      color: 'text-purple-500'
    },
    {
      label: 'Alerts Today',
      value: '23',
      severity: { critical: 3, warning: 12, info: 8 },
      icon: AlertTriangle,
      color: 'text-red-500'
    }
  ];

  return (
    <div className="px-6 pt-6 pb-3">
      <div className="grid grid-cols-5 gap-4">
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
                    kpi.trend === 'up' && kpi.label !== 'Downtime' 
                      ? 'text-green-500' 
                      : kpi.trend === 'down' || kpi.label === 'Downtime'
                      ? 'text-red-500'
                      : 'text-gray-500'
                  }`}>
                    {kpi.change}
                  </span>
                )}
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl">{kpi.value}</span>
                  {kpi.total && <span className="text-sm text-gray-500">{kpi.total}</span>}
                  {kpi.unit && <span className="text-sm text-gray-500">{kpi.unit}</span>}
                </div>
                <p className="text-xs text-gray-500">{kpi.label}</p>
                {kpi.severity && (
                  <div className="flex items-center gap-2 text-xs mt-2">
                    <span className="text-red-500">{kpi.severity.critical} Critical</span>
                    <span className="text-orange-500">{kpi.severity.warning} Warning</span>
                    <span className="text-blue-500">{kpi.severity.info} Info</span>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
