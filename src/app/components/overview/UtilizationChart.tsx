import { Card } from '../ui/card';
import { Progress } from '../ui/progress';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

export function UtilizationChart() {
  const sparklineData = [
    { value: 68 },
    { value: 71 },
    { value: 69 },
    { value: 73 },
    { value: 76 },
    { value: 74 },
    { value: 73.4 },
  ];

  return (
    <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <h4 className="text-sm text-gray-500 mb-3">Utilization %</h4>
      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl">73.4%</span>
          <span className="text-sm text-green-500">+2.3%</span>
        </div>
        <Progress value={73.4} className="h-2" />
        <div className="h-12">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparklineData}>
              <defs>
                <linearGradient id="utilization-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                fill="url(#utilization-gradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-gray-500">Last 7 days trend</p>
      </div>
    </Card>
  );
}