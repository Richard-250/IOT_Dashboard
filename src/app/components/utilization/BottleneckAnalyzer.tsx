import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { AlertTriangle } from 'lucide-react';

export function BottleneckAnalyzer() {
  const stages = [
    { name: 'Excavation', throughput: 340, queueTime: 2.3, utilization: 85, isBottleneck: false },
    { name: 'Loading', throughput: 280, queueTime: 8.5, utilization: 95, isBottleneck: true },
    { name: 'Hauling', throughput: 320, queueTime: 3.2, utilization: 78, isBottleneck: false },
    { name: 'Dumping', throughput: 330, queueTime: 1.8, utilization: 72, isBottleneck: false },
    { name: 'Return', throughput: 335, queueTime: 1.5, utilization: 68, isBottleneck: false },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Bottleneck Analyzer</h3>
        <p className="text-sm text-gray-500">Flow analysis with queue times</p>
      </div>

      {/* Flow Visualization */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          {stages.map((stage, index) => (
            <div key={stage.name} className="flex items-center flex-1">
              <div className={`relative flex-1 ${index < stages.length - 1 ? 'mr-2' : ''}`}>
                <div
                  className={`p-4 rounded-lg border-2 transition-all ${
                    stage.isBottleneck
                      ? 'border-red-500 bg-red-500 bg-opacity-10'
                      : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">{stage.name}</span>
                    {stage.isBottleneck && (
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    {stage.throughput} units/hr
                  </p>
                </div>
              </div>
              {index < stages.length - 1 && (
                <div className="w-8 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-gray-300 dark:bg-gray-700" />
                  <div className="absolute w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-gray-300 dark:border-t-gray-700 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Details Table */}
      <div className="space-y-2">
        <h4 className="text-sm mb-3">Stage Details</h4>
        {stages.map((stage) => (
          <div
            key={stage.name}
            className={`p-3 rounded-lg border ${
              stage.isBottleneck
                ? 'border-red-500 bg-red-500 bg-opacity-5'
                : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm">{stage.name}</span>
                {stage.isBottleneck && (
                  <Badge className="bg-red-500 text-white text-xs">Bottleneck</Badge>
                )}
              </div>
              <div className="flex items-center gap-6 text-xs">
                <div>
                  <span className="text-gray-500">Queue: </span>
                  <span className={stage.queueTime > 5 ? 'text-red-500' : 'text-gray-400'}>
                    {stage.queueTime} min
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Utilization: </span>
                  <span className={stage.utilization > 90 ? 'text-orange-500' : 'text-gray-400'}>
                    {stage.utilization}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
