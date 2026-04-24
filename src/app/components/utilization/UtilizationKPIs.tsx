import { Gauge, TrendingUp, AlertOctagon, Users } from 'lucide-react';
import { Card } from '../ui/card';

export function UtilizationKPIs() {
  const kpis = [
    {
      label: 'OEE Score',
      value: '78.5%',
      breakdown: 'A: 85% • P: 92% • Q: 98%',
      change: '+3.2%',
      trend: 'up',
      icon: Gauge,
      color: 'text-blue-500'
    },
    {
      label: 'Throughput',
      value: '2,847',
      unit: 'units/day',
      change: '+142',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-500'
    },
    {
      label: 'Bottleneck Index',
      value: '0.68',
      subtitle: 'Loading station',
      change: '-0.12',
      trend: 'down',
      icon: AlertOctagon,
      color: 'text-orange-500'
    },
    {
      label: 'Operator Adherence',
      value: '91.2%',
      change: '+2.8%',
      trend: 'up',
      icon: Users,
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
                  kpi.trend === 'up' && !kpi.label.includes('Bottleneck') ? 'text-green-500' : 
                  kpi.trend === 'down' && kpi.label.includes('Bottleneck') ? 'text-green-500' : 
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
              {kpi.breakdown && (
                <p className="text-xs text-gray-400">{kpi.breakdown}</p>
              )}
              {kpi.subtitle && (
                <p className="text-xs text-orange-500">{kpi.subtitle}</p>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
