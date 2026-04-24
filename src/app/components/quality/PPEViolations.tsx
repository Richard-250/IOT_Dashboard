import { Card } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from '../ui/badge';
import { Camera } from 'lucide-react';

export function PPEViolations() {
  const data = [
    { type: 'No Helmet', count: 8 },
    { type: 'No Vest', count: 5 },
    { type: 'Zone Violation', count: 12 },
    { type: 'No Gloves', count: 3 },
    { type: 'No Boots', count: 2 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">PPE & Zone Violations</h3>
          <p className="text-sm text-gray-500">CV detection this week</p>
        </div>
        <Badge variant="outline" className="gap-1 text-orange-500">
          <Camera className="w-3 h-3" />
          30 Detected
        </Badge>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="type" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
            />
            <Bar dataKey="count" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-orange-500 bg-opacity-10 border border-orange-500">
        <p className="text-sm text-orange-500">
          ⚠ Zone violations increased 40% this week - schedule safety briefing
        </p>
      </div>
    </Card>
  );
}
