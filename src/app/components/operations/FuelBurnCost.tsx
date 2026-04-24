import { Card } from '../ui/card';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function FuelBurnCost() {
  const data = [
    { day: 'Mon', fuel: 1240, cost: 3720 },
    { day: 'Tue', fuel: 1350, cost: 4050 },
    { day: 'Wed', fuel: 1180, cost: 3540 },
    { day: 'Thu', fuel: 1420, cost: 4260 },
    { day: 'Fri', fuel: 1290, cost: 3870 },
    { day: 'Sat', fuel: 980, cost: 2940 },
    { day: 'Sun', fuel: 850, cost: 2550 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div>
        <h3 className="text-lg">Fuel Burn & Cost</h3>
        <p className="text-sm text-gray-500">Last 7 days</p>
      </div>

      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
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
            <Bar yAxisId="left" dataKey="fuel" fill="#3b82f6" name="Fuel (L)" />
            <Line yAxisId="right" type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={2} name="Cost ($)" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
