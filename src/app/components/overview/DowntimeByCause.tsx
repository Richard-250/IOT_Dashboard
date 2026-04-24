import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingDown } from 'lucide-react';

export function DowntimeByCause() {
  const data = [
    { cause: 'Mechanical', hours: 48.5, percentage: 34 },
    { cause: 'Planned PM', hours: 35.2, percentage: 25 },
    { cause: 'Operator', hours: 28.8, percentage: 20 },
    { cause: 'Fuel/Parts', hours: 18.3, percentage: 13 },
    { cause: 'Weather', hours: 11.7, percentage: 8 },
  ];

  const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#6b7280'];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Downtime by Cause</h3>
          <p className="text-sm text-gray-500">Pareto analysis - Last 30 days</p>
        </div>
        <Button variant="outline" size="sm">
          <TrendingDown className="w-4 h-4" />
        </Button>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis 
              dataKey="cause" 
              tick={{ fontSize: 12 }}
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              className="text-gray-600 dark:text-gray-400"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
                fontSize: '12px'
              }}
            />
            <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={item.cause} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: colors[index] }} />
              <span className="text-gray-600 dark:text-gray-400">{item.cause}</span>
            </div>
            <div className="flex items-center gap-3">
              <span>{item.hours} hrs</span>
              <span className="text-gray-500">({item.percentage}%)</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
