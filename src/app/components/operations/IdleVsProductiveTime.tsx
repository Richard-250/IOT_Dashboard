import { Card } from '../ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function IdleVsProductiveTime() {
  const data = [
    { hour: '00:00', productive: 65, idle: 15 },
    { hour: '04:00', productive: 45, idle: 25 },
    { hour: '08:00', productive: 85, idle: 10 },
    { hour: '12:00', productive: 90, idle: 8 },
    { hour: '16:00', productive: 78, idle: 18 },
    { hour: '20:00', productive: 55, idle: 22 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div>
        <h3 className="text-lg">Idle vs Productive Time</h3>
        <p className="text-sm text-gray-500">Last 24 hours</p>
      </div>

      <div className="h-48 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="idle-productiveGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="idle-idleGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis dataKey="hour" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="productive"
              stackId="1"
              stroke="#10b981"
              fill="url(#idle-productiveGradient)"
              name="Productive Time"
            />
            <Area
              type="monotone"
              dataKey="idle"
              stackId="1"
              stroke="#f59e0b"
              fill="url(#idle-idleGradient)"
              name="Idle Time"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}