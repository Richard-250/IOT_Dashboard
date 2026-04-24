import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';

export function UtilizationHeatmap() {
  const sites = ['Site A', 'Site B', 'Site C', 'Site D'];
  const shifts = ['Day', 'Night'];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Generate mock utilization data (0-100)
  const generateUtilization = () => Math.floor(Math.random() * 40) + 60;

  const getColor = (value: number) => {
    if (value >= 85) return 'bg-green-500';
    if (value >= 70) return 'bg-blue-500';
    if (value >= 55) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Utilization Heatmap</h3>
          <p className="text-sm text-gray-500">By site & shift - Last 7 days</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {sites.map((site) => (
          <div key={site} className="space-y-2">
            <h4 className="text-sm">{site}</h4>
            {shifts.map((shift) => (
              <div key={shift} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-12">{shift}</span>
                <div className="flex gap-1 flex-1">
                  {days.map((day) => {
                    const value = generateUtilization();
                    return (
                      <div
                        key={day}
                        className="group relative flex-1 h-8 rounded cursor-pointer transition-transform hover:scale-105"
                      >
                        <div className={`w-full h-full ${getColor(value)} rounded opacity-80 hover:opacity-100`} />
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          {day}: {value}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-xs">
        <span className="text-gray-500">Utilization:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded" />
          <span>{'<'}55%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded" />
          <span>55-70%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span>70-85%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span>{'>'}85%</span>
        </div>
      </div>
    </Card>
  );
}
