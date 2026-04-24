import { Card } from '../ui/card';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function RootCausePareto() {
  const data = [
    { cause: 'Operator Error', count: 12, cumulative: 40 },
    { cause: 'Equipment Failure', count: 8, cumulative: 67 },
    { cause: 'Process Issue', count: 5, cumulative: 83 },
    { cause: 'Material Defect', count: 3, cumulative: 93 },
    { cause: 'Other', count: 2, cumulative: 100 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Root Cause Pareto</h3>
        <p className="text-sm text-gray-500">Defects & incidents analysis</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis 
              dataKey="cause" 
              tick={{ fontSize: 11 }} 
              angle={-15}
              textAnchor="end"
              height={80}
            />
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
            <Bar yAxisId="left" dataKey="count" fill="#3b82f6" name="Count" />
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="cumulative" 
              stroke="#ef4444" 
              strokeWidth={2}
              name="Cumulative %"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-sm">
        <p className="text-gray-500">
          <span className="text-orange-500">Top 2 causes</span> account for{' '}
          <span className="">67% of all defects/incidents</span>
        </p>
      </div>
    </Card>
  );
}
