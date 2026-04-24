import { Card } from '../ui/card';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export function FuelCostTrend() {
  const data = [
    { value: 12400 },
    { value: 13200 },
    { value: 12800 },
    { value: 13500 },
    { value: 12900 },
    { value: 13100 },
    { value: 12750 },
  ];

  return (
    <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <h4 className="text-sm text-gray-500 mb-3">Fuel Cost/Day</h4>
      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl">$12.7K</span>
          <span className="text-sm text-green-500">-$430</span>
        </div>
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line
                type="monotone"
                dataKey="value"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-gray-500">7-day average trend</p>
      </div>
    </Card>
  );
}
