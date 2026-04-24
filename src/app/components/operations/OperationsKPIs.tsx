import { Truck, Clock, CheckCircle2, Timer } from 'lucide-react';
import { Card } from '../ui/card';

export function OperationsKPIs() {
  const kpis = [
    {
      label: 'Trips Today',
      value: '342',
      change: '+28',
      trend: 'up',
      icon: Truck,
      color: 'text-blue-500'
    },
    {
      label: 'Avg Idle %',
      value: '18.3%',
      change: '-2.1%',
      trend: 'down',
      icon: Clock,
      color: 'text-orange-500'
    },
    {
      label: 'On-Time Arrivals',
      value: '94.2%',
      change: '+3.4%',
      trend: 'up',
      icon: CheckCircle2,
      color: 'text-green-500'
    },
    {
      label: 'Gate Queue Time',
      value: '12.4',
      unit: 'min',
      change: '-3.2 min',
      trend: 'down',
      icon: Timer,
      color: 'text-purple-500'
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
                  (kpi.trend === 'up' && !kpi.label.includes('Idle')) || (kpi.trend === 'down' && kpi.label.includes('Idle'))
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
                {kpi.unit && <span className="text-sm text-gray-500">{kpi.unit}</span>}
              </div>
              <p className="text-xs text-gray-500">{kpi.label}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
