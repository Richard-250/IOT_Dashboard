import { Card } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { Badge } from '../ui/badge';
import { AlertTriangle } from 'lucide-react';

export function IdleEmissions() {
  const data = [
    { hour: '00:00', emissions: 12.3, isAnomaly: false },
    { hour: '02:00', emissions: 11.8, isAnomaly: false },
    { hour: '04:00', emissions: 15.2, isAnomaly: true },
    { hour: '06:00', emissions: 13.1, isAnomaly: false },
    { hour: '08:00', emissions: 18.5, isAnomaly: false },
    { hour: '10:00', emissions: 16.2, isAnomaly: false },
    { hour: '12:00', emissions: 19.8, isAnomaly: false },
    { hour: '14:00', emissions: 17.3, isAnomaly: false },
    { hour: '16:00', emissions: 24.6, isAnomaly: true },
    { hour: '18:00', emissions: 15.9, isAnomaly: false },
    { hour: '20:00', emissions: 14.2, isAnomaly: false },
    { hour: '22:00', emissions: 12.7, isAnomaly: false },
  ];

  const anomalies = data.filter(d => d.isAnomaly);

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Idle Emissions</h3>
          <p className="text-sm text-gray-500">Trend with anomaly detection</p>
        </div>
        <Badge variant="outline" className="gap-1 text-orange-500">
          <AlertTriangle className="w-3 h-3" />
          {anomalies.length} Anomalies
        </Badge>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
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
            <Line 
              type="monotone" 
              dataKey="emissions" 
              stroke="#f59e0b" 
              strokeWidth={2}
              name="CO₂ kg/hr"
            />
            {anomalies.map((anomaly, index) => (
              <ReferenceDot
                key={`anomaly-${anomaly.hour}-${index}`}
                x={anomaly.hour}
                y={anomaly.emissions}
                r={6}
                fill="#ef4444"
                stroke="#fff"
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-2">
        <h4 className="text-sm">Detected Anomalies</h4>
        {anomalies.map((anomaly, index) => (
          <div
            key={index}
            className="p-2 rounded bg-red-500 bg-opacity-10 border border-red-500 text-xs"
          >
            <span className="text-red-500">{anomaly.hour}: </span>
            <span>{anomaly.emissions} kg/hr - </span>
            <span className="text-gray-500">60% above average</span>
          </div>
        ))}
      </div>
    </Card>
  );
}