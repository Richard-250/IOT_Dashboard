import { Fuel, Clock, Cloud, Zap } from 'lucide-react';
import { Card } from '../ui/card';

export function EnergyKPIs() {
  const kpis = [
    {
      label: 'Fuel per Output Unit',
      value: '2.34',
      unit: 'L/unit',
      change: '-0.12',
      trend: 'down',
      icon: Fuel,
      color: 'text-blue-500'
    },
    {
      label: 'Idle Fuel %',
      value: '18.3%',
      change: '-2.4%',
      trend: 'down',
      icon: Clock,
      color: 'text-orange-500'
    },
    {
      label: 'CO₂e Estimate',
      value: '142.5',
      unit: 'tons/day',
      change: '-8.2',
      trend: 'down',
      icon: Cloud,
      color: 'text-green-500'
    },
    {
      label: 'Generator Load Factor',
      value: '76.8%',
      change: '+3.2%',
      trend: 'up',
      icon: Zap,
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
                  kpi.trend === 'down' && !kpi.label.includes('Generator') ? 'text-green-500' : 
                  kpi.trend === 'up' && kpi.label.includes('Generator') ? 'text-green-500' : 
                  'text-red-500'
                }`}>
                  {kpi.change}
                </span>
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl">{kpi.value}</span>
                {kpi.unit && <span className="text-xs text-gray-500">{kpi.unit}</span>}
              </div>
              <p className="text-xs text-gray-500">{kpi.label}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
