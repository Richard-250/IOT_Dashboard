import { Card } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function JobCategoryThroughput() {
  const data = [
    { date: 'Oct 13', excavation: 320, hauling: 450, loading: 380, grading: 280 },
    { date: 'Oct 14', excavation: 340, hauling: 420, loading: 390, grading: 300 },
    { date: 'Oct 15', excavation: 310, hauling: 480, loading: 370, grading: 290 },
    { date: 'Oct 16', excavation: 350, hauling: 460, loading: 400, grading: 310 },
    { date: 'Oct 17', excavation: 330, hauling: 470, loading: 385, grading: 295 },
    { date: 'Oct 18', excavation: 360, hauling: 440, loading: 395, grading: 305 },
    { date: 'Oct 19', excavation: 345, hauling: 455, loading: 390, grading: 300 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Job Category Throughput</h3>
        <p className="text-sm text-gray-500">Units completed per day by category</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="excavation" stroke="#3b82f6" strokeWidth={2} name="Excavation" />
            <Line type="monotone" dataKey="hauling" stroke="#10b981" strokeWidth={2} name="Hauling" />
            <Line type="monotone" dataKey="loading" stroke="#f59e0b" strokeWidth={2} name="Loading" />
            <Line type="monotone" dataKey="grading" stroke="#8b5cf6" strokeWidth={2} name="Grading" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
