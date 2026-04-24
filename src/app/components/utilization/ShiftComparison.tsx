import { Card } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function ShiftComparison() {
  const data = [
    { day: 'Oct 13', day_shift: 82, night_shift: 68 },
    { day: 'Oct 14', day_shift: 78, night_shift: 72 },
    { day: 'Oct 15', day_shift: 85, night_shift: 70 },
    { day: 'Oct 16', day_shift: 80, night_shift: 75 },
    { day: 'Oct 17', day_shift: 83, night_shift: 71 },
    { day: 'Oct 18', day_shift: 86, night_shift: 74 },
    { day: 'Oct 19', day_shift: 84, night_shift: 76 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Shift Comparison</h3>
        <p className="text-sm text-gray-500">Last 7 days utilization %</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Bar dataKey="day_shift" fill="#3b82f6" name="Day Shift %" />
            <Bar dataKey="night_shift" fill="#8b5cf6" name="Night Shift %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div>
          <p className="text-xs text-gray-500 mb-1">Avg Day Shift</p>
          <p className="text-lg text-blue-500">82.6%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Avg Night Shift</p>
          <p className="text-lg text-purple-500">72.3%</p>
        </div>
      </div>
    </Card>
  );
}
