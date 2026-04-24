import { CheckCircle2, XCircle, AlertTriangle, Shield } from 'lucide-react';
import { Card } from '../ui/card';

export function QualityKPIs() {
  const kpis = [
    {
      label: 'Inspection Pass %',
      value: '94.7%',
      change: '+1.2%',
      trend: 'up',
      icon: CheckCircle2,
      color: 'text-green-500'
    },
    {
      label: 'Defect Rate',
      value: '3.2%',
      change: '-0.8%',
      trend: 'down',
      icon: XCircle,
      color: 'text-red-500'
    },
    {
      label: 'Incidents',
      value: '2',
      subtitle: 'MTD: 2 / YTD: 18',
      change: '-1',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-orange-500'
    },
    {
      label: 'Near-Misses',
      value: '8',
      subtitle: 'This month',
      change: '+2',
      trend: 'up',
      icon: Shield,
      color: 'text-blue-500'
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
                  (kpi.trend === 'up' && !kpi.label.includes('Near')) ||
                  (kpi.trend === 'down' && (kpi.label.includes('Defect') || kpi.label.includes('Incidents')))
                    ? 'text-green-500' 
                    : 'text-red-500'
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
