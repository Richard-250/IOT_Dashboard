import { Card } from '../ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export function AssetStatusDonut() {
  const data = [
    { name: 'Active', value: 247, color: '#10b981' },
    { name: 'Idle', value: 23, color: '#f59e0b' },
    { name: 'Offline', value: 15, color: '#6b7280' },
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <h4 className="text-sm text-gray-500 mb-3">Active vs Offline</h4>
      <div className="relative h-32">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl">{total}</span>
          <span className="text-xs text-gray-500">Assets</span>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-gray-600 dark:text-gray-400">{item.name}</span>
            </div>
            <span>{item.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
