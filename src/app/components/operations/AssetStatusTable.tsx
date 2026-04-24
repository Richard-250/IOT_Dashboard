import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '../ui/button';

export function AssetStatusTable() {
  const assets = [
    { id: 'EXC-001', type: 'Excavator', health: 95, fuel: 78, lastPing: '2s', status: 'active' },
    { id: 'DMP-045', type: 'Dump Truck', health: 88, fuel: 45, lastPing: '5s', status: 'active' },
    { id: 'LDR-023', type: 'Loader', health: 92, fuel: 82, lastPing: '3s', status: 'idle' },
    { id: 'DMP-089', type: 'Dump Truck', health: 45, fuel: 23, lastPing: '8s', status: 'warning' },
    { id: 'GEN-012', type: 'Generator', health: 98, fuel: 91, lastPing: '1s', status: 'active' },
    { id: 'DOZ-031', type: 'Dozer', health: 0, fuel: 0, lastPing: '2m', status: 'offline' },
  ];

  const getHealthColor = (health: number) => {
    if (health >= 80) return 'text-green-500';
    if (health >= 50) return 'text-orange-500';
    return 'text-red-500';
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      active: 'bg-green-500',
      idle: 'bg-yellow-500',
      warning: 'bg-orange-500',
      offline: 'bg-gray-500'
    };
    return configs[status as keyof typeof configs] || 'bg-gray-500';
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Asset Status</h3>
          <p className="text-sm text-gray-500">Live health, fuel & connectivity</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-2">
                <Button variant="ghost" size="sm" className="h-auto p-0">
                  Asset ID
                  <ArrowUpDown className="w-3 h-3 ml-1" />
                </Button>
              </th>
              <th className="text-left py-3 px-2">Type</th>
              <th className="text-left py-3 px-2">
                <Button variant="ghost" size="sm" className="h-auto p-0">
                  Health
                  <ArrowUpDown className="w-3 h-3 ml-1" />
                </Button>
              </th>
              <th className="text-left py-3 px-2">Fuel %</th>
              <th className="text-left py-3 px-2">Last Ping</th>
              <th className="text-left py-3 px-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                <td className="py-3 px-2">{asset.id}</td>
                <td className="py-3 px-2 text-gray-500">{asset.type}</td>
                <td className="py-3 px-2">
                  <span className={getHealthColor(asset.health)}>{asset.health}%</span>
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${asset.fuel}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{asset.fuel}%</span>
                  </div>
                </td>
                <td className="py-3 px-2 text-gray-500">{asset.lastPing}</td>
                <td className="py-3 px-2">
                  <Badge className={`${getStatusBadge(asset.status)} text-white text-xs`}>
                    {asset.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
