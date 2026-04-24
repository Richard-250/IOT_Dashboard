import { Card } from '../ui/card';
import { Clock } from 'lucide-react';

export function MTBFMetrics() {
  return (
    <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <h4 className="text-sm text-gray-500 mb-3">MTBF / MTTR</h4>
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">MTBF</span>
            <Clock className="w-3 h-3 text-gray-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl">247</span>
            <span className="text-sm text-gray-500">hrs</span>
          </div>
          <div className="text-xs text-green-500">+12 hrs from avg</div>
        </div>
        <div className="h-px bg-gray-200 dark:bg-gray-700" />
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">MTTR</span>
            <Clock className="w-3 h-3 text-gray-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl">4.2</span>
            <span className="text-sm text-gray-500">hrs</span>
          </div>
          <div className="text-xs text-green-500">-0.8 hrs improvement</div>
        </div>
      </div>
    </Card>
  );
}
