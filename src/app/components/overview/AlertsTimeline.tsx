import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Bell } from 'lucide-react';

export function AlertsTimeline() {
  const data = [
    { day: 'Oct 13', critical: 5, warning: 18, info: 12 },
    { day: 'Oct 14', critical: 3, warning: 22, info: 15 },
    { day: 'Oct 15', critical: 7, warning: 16, info: 9 },
    { day: 'Oct 16', critical: 4, warning: 19, info: 14 },
    { day: 'Oct 17', critical: 2, warning: 24, info: 11 },
    { day: 'Oct 18', critical: 6, warning: 15, info: 13 },
    { day: 'Oct 19', critical: 3, warning: 12, info: 8 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Alerts Timeline</h3>
          <p className="text-sm text-gray-500">Severity trend - Last 7 days</p>
        </div>
        <Button variant="outline" size="sm">
          <Bell className="w-4 h-4" />
        </Button>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="alerts-criticalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="alerts-warningGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="alerts-infoGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis 
              dataKey="day" 
              tick={{ fontSize: 12 }}
              className="text-gray-600 dark:text-gray-400"
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              className="text-gray-600 dark:text-gray-400"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
                fontSize: '12px'
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="critical"
              stackId="1"
              stroke="#ef4444"
              fill="url(#alerts-criticalGradient)"
              name="Critical"
            />
            <Area
              type="monotone"
              dataKey="warning"
              stackId="1"
              stroke="#f59e0b"
              fill="url(#alerts-warningGradient)"
              name="Warning"
            />
            <Area
              type="monotone"
              dataKey="info"
              stackId="1"
              stroke="#3b82f6"
              fill="url(#alerts-infoGradient)"
              name="Info"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Total alerts today</span>
          <div className="flex items-center gap-4">
            <span className="text-red-500">3 Critical</span>
            <span className="text-orange-500">12 Warning</span>
            <span className="text-blue-500">8 Info</span>
          </div>
        </div>
      </div>
    </Card>
  );
}