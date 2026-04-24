import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export function HealthScoresGrid() {
  const assets = [
    { id: 'EXC-001', type: 'Excavator', health: 95, trend: [92, 93, 94, 93, 94, 95, 95] },
    { id: 'DMP-045', type: 'Dump Truck', health: 88, trend: [90, 89, 88, 89, 88, 87, 88] },
    { id: 'LDR-023', type: 'Loader', health: 92, trend: [88, 89, 90, 91, 92, 92, 92] },
    { id: 'DMP-089', type: 'Dump Truck', health: 45, trend: [78, 72, 65, 58, 52, 48, 45] },
    { id: 'GEN-012', type: 'Generator', health: 98, trend: [97, 97, 98, 98, 98, 98, 98] },
    { id: 'DOZ-031', type: 'Dozer', health: 76, trend: [82, 81, 80, 78, 77, 76, 76] },
    { id: 'EXC-007', type: 'Excavator', health: 82, trend: [80, 81, 82, 82, 82, 83, 82] },
    { id: 'LDR-056', type: 'Loader', health: 68, trend: [75, 73, 72, 70, 69, 68, 68] },
  ];

  const getHealthColor = (health: number) => {
    if (health >= 80) return { bg: 'bg-green-500', text: 'text-green-500' };
    if (health >= 60) return { bg: 'bg-orange-500', text: 'text-orange-500' };
    return { bg: 'bg-red-500', text: 'text-red-500' };
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Health Scores by Asset</h3>
        <p className="text-sm text-gray-500">7-day trend analysis</p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {assets.map((asset) => {
          const colors = getHealthColor(asset.health);
          const trendData = asset.trend.map(value => ({ value }));
          
          return (
            <div
              key={asset.id}
              className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm">{asset.id}</p>
                  <p className="text-xs text-gray-500">{asset.type}</p>
                </div>
                <Badge className={`${colors.bg} text-white text-xs`}>
                  {asset.health}%
                </Badge>
              </div>
              
              <div className="h-12 mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke={colors.text.includes('green') ? '#10b981' : colors.text.includes('orange') ? '#f59e0b' : '#ef4444'}
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="flex items-center justify-between mt-2 text-xs">
                <span className="text-gray-500">Last 7 days</span>
                <span className={asset.trend[6] >= asset.trend[0] ? 'text-green-500' : 'text-red-500'}>
                  {asset.trend[6] >= asset.trend[0] ? '↑' : '↓'} {Math.abs(asset.trend[6] - asset.trend[0])}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
