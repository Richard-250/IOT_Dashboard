import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Package, AlertTriangle } from 'lucide-react';

export function PartsInventory() {
  const parts = [
    { name: 'Hydraulic Pump', stock: 2, min: 5, demand: 3, risk: 'critical', leadTime: '3 days' },
    { name: 'Air Filter', stock: 12, min: 10, demand: 1, risk: 'warning', leadTime: '1 day' },
    { name: 'Oil Filter', stock: 25, min: 15, demand: 2, risk: 'ok', leadTime: '1 day' },
    { name: 'Brake Pads', stock: 8, min: 12, demand: 2, risk: 'warning', leadTime: '2 days' },
    { name: 'Alternator Belt', stock: 4, min: 8, demand: 1, risk: 'warning', leadTime: '2 days' },
  ];

  const getRiskColor = (risk: string) => {
    const colors = {
      critical: { bg: 'bg-red-500', text: 'text-red-500' },
      warning: { bg: 'bg-orange-500', text: 'text-orange-500' },
      ok: { bg: 'bg-green-500', text: 'text-green-500' }
    };
    return colors[risk as keyof typeof colors] || colors.ok;
  };

  const stockPercentage = (stock: number, min: number) => {
    return Math.min((stock / min) * 100, 100);
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Parts Inventory</h3>
          <p className="text-sm text-gray-500">Stock-out risk & critical items</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1 text-red-500">
            <AlertTriangle className="w-3 h-3" />
            2 Critical
          </Badge>
        </div>
      </div>

      {/* Stock-out Risk Gauge */}
      <div className="mb-6 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm">Overall Stock Risk</span>
          <span className="text-sm text-orange-500">Medium</span>
        </div>
        <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className="absolute h-full bg-gradient-to-r from-green-500 via-orange-500 to-red-500 w-full" />
          <div className="absolute h-full bg-gray-200 dark:bg-gray-900" style={{ left: '58%', right: 0 }} />
        </div>
        <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
          <span>Safe</span>
          <span>At Risk</span>
        </div>
      </div>

      {/* Critical Items List */}
      <div className="space-y-3">
        <h4 className="text-sm">Critical Items</h4>
        {parts.map((part, index) => {
          const colors = getRiskColor(part.risk);
          return (
            <div
              key={index}
              className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Package className={`w-4 h-4 ${colors.text}`} />
                    <span className="text-sm">{part.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>Stock: {part.stock} / Min: {part.min}</span>
                    <span>Demand: {part.demand}</span>
                    <span>Lead: {part.leadTime}</span>
                  </div>
                </div>
                <Badge className={`${colors.bg} text-white text-xs shrink-0 ml-2`}>
                  {part.risk}
                </Badge>
              </div>
              
              {/* Stock Level Bar */}
              <div className="relative w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${colors.bg} transition-all`}
                  style={{ width: `${stockPercentage(part.stock, part.min)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <Button variant="outline" className="w-full mt-4">
        Order Critical Parts
      </Button>
    </Card>
  );
}
