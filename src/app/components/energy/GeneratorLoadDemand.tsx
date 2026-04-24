import { Card } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, ComposedChart } from 'recharts';

export function GeneratorLoadDemand() {
  const data = [
    { time: '00:00', load: 42, demand: 38, efficiency: 68 },
    { time: '04:00', load: 38, demand: 35, efficiency: 72 },
    { time: '08:00', load: 68, demand: 65, efficiency: 85 },
    { time: '12:00', load: 78, demand: 75, efficiency: 88 },
    { time: '16:00', load: 72, demand: 68, efficiency: 86 },
    { time: '20:00', load: 52, demand: 48, efficiency: 75 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Generator Load vs Demand</h3>
        <p className="text-sm text-gray-500">With efficiency zones</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="generator-efficiencyZone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="time" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="efficiency"
              fill="url(#generator-efficiencyZone)"
              stroke="none"
              name="Efficiency Zone %"
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="load"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Load %"
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="demand"
              stroke="#10b981"
              strokeWidth={2}
              name="Demand %"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-sm">
        <div>
          <p className="text-xs text-gray-500 mb-1">Avg Load</p>
          <p className="text-blue-500">58.3%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Avg Efficiency</p>
          <p className="text-green-500">79.0%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Optimal Zone</p>
          <p className="text-purple-500">75-85%</p>
        </div>
      </div>
    </Card>
  );
}