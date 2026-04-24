import { Card } from '../ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function EnergyIntensity() {
  const data = [
    { name: 'EXC-001', byAsset: 2.1, bySite: 2.4 },
    { name: 'DMP-045', byAsset: 3.2, bySite: 2.4 },
    { name: 'LDR-023', byAsset: 1.8, bySite: 2.4 },
    { name: 'GEN-012', byAsset: 4.5, bySite: 2.4 },
    { name: 'DOZ-031', byAsset: 2.7, bySite: 2.4 },
    { name: 'EXC-007', byAsset: 2.3, bySite: 2.4 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Energy Intensity by Asset/Site</h3>
        <p className="text-sm text-gray-500">Fuel consumption L/unit output</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Bar dataKey="byAsset" fill="#3b82f6" name="Asset Intensity" />
            <Bar dataKey="bySite" fill="#10b981" name="Site Average" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm">
        <div>
          <span className="text-gray-500">Fleet Average: </span>
          <span className="text-blue-500">2.6 L/unit</span>
        </div>
        <div>
          <span className="text-gray-500">Target: </span>
          <span className="text-green-500">2.2 L/unit</span>
        </div>
      </div>
    </Card>
  );
}
