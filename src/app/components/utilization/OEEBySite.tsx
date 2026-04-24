import { Card } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function OEEBySite() {
  const data = [
    { site: 'Site A', availability: 28, performance: 24, quality: 26 },
    { site: 'Site B', availability: 25, performance: 28, quality: 29 },
    { site: 'Site C', availability: 22, performance: 26, quality: 27 },
    { site: 'Site D', availability: 27, performance: 25, quality: 28 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">OEE by Site/Line</h3>
        <p className="text-sm text-gray-500">Availability • Performance • Quality breakdown</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis dataKey="site" type="category" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Bar dataKey="availability" stackId="a" fill="#3b82f6" name="Availability %" />
            <Bar dataKey="performance" stackId="a" fill="#10b981" name="Performance %" />
            <Bar dataKey="quality" stackId="a" fill="#8b5cf6" name="Quality %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        {data.map((site) => {
          const total = site.availability + site.performance + site.quality;
          return (
            <div key={site.site} className="text-center">
              <p className="text-xs text-gray-500 mb-1">{site.site}</p>
              <p className="text-lg">{total}%</p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
