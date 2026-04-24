import { Card } from '../ui/card';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Badge } from '../ui/badge';
import { AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';

export function FuelTheftEvents() {
  const data = [
    { time: 2, drop: 5, isSuspicious: false, asset: 'DMP-045' },
    { time: 5, drop: 8, isSuspicious: false, asset: 'EXC-001' },
    { time: 8, drop: 32, isSuspicious: true, asset: 'DMP-089' },
    { time: 12, drop: 6, isSuspicious: false, asset: 'LDR-023' },
    { time: 15, drop: 28, isSuspicious: true, asset: 'GEN-012' },
    { time: 18, drop: 7, isSuspicious: false, asset: 'DOZ-031' },
    { time: 21, drop: 9, isSuspicious: false, asset: 'EXC-007' },
  ];

  const suspiciousEvents = data.filter(d => d.isSuspicious);

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Fuel Theft/Sudden Drop Events</h3>
          <p className="text-sm text-gray-500">Scatter plot with alerts</p>
        </div>
        <Badge variant="outline" className="gap-1 text-red-500">
          <AlertTriangle className="w-3 h-3" />
          {suspiciousEvents.length} Flagged
        </Badge>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
            <XAxis 
              dataKey="time" 
              name="Time" 
              tick={{ fontSize: 12 }}
              label={{ value: 'Hour of Day', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              dataKey="drop" 
              name="Fuel Drop" 
              tick={{ fontSize: 12 }}
              label={{ value: 'Fuel Drop (L)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgb(17 24 39)',
                border: '1px solid rgb(55 65 81)',
                borderRadius: '0.5rem',
              }}
              content={({ payload }) => {
                if (payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-gray-900 p-2 rounded text-xs">
                      <p className="text-white">{data.asset}</p>
                      <p className="text-gray-400">Time: {data.time}:00</p>
                      <p className="text-orange-500">Drop: {data.drop}L</p>
                      {data.isSuspicious && (
                        <p className="text-red-500">⚠ Suspicious</p>
                      )}
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine y={20} stroke="#ef4444" strokeDasharray="3 3" label="Threshold" />
            <Scatter
              data={data.filter(d => !d.isSuspicious)}
              fill="#3b82f6"
            />
            <Scatter
              data={data.filter(d => d.isSuspicious)}
              fill="#ef4444"
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-sm">Flagged Events</h4>
          <Button variant="outline" size="sm" className="text-xs">
            Investigate All
          </Button>
        </div>
        {suspiciousEvents.map((event, index) => (
          <div
            key={`theft-${event.asset}-${event.time}-${index}`}
            className="p-3 rounded-lg bg-red-500 bg-opacity-10 border border-red-500"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">{event.asset}</p>
                <p className="text-xs text-gray-500">
                  {event.time}:00 - Sudden drop: {event.drop}L
                </p>
              </div>
              <Button variant="outline" size="sm" className="text-xs">
                Flag Theft
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}