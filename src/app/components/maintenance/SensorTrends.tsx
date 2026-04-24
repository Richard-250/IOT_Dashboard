import { Card } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function SensorTrends() {
  const vibrationData = [
    { time: '00:00', value: 2.1, threshold: 3.5 },
    { time: '04:00', value: 2.3, threshold: 3.5 },
    { time: '08:00', value: 2.8, threshold: 3.5 },
    { time: '12:00', value: 3.2, threshold: 3.5 },
    { time: '16:00', value: 3.9, threshold: 3.5 },
    { time: '20:00', value: 3.6, threshold: 3.5 },
  ];

  const temperatureData = [
    { time: '00:00', value: 68, threshold: 85 },
    { time: '04:00', value: 72, threshold: 85 },
    { time: '08:00', value: 78, threshold: 85 },
    { time: '12:00', value: 82, threshold: 85 },
    { time: '16:00', value: 88, threshold: 85 },
    { time: '20:00', value: 84, threshold: 85 },
  ];

  const pressureData = [
    { time: '00:00', value: 42, threshold: 50 },
    { time: '04:00', value: 44, threshold: 50 },
    { time: '08:00', value: 46, threshold: 50 },
    { time: '12:00', value: 48, threshold: 50 },
    { time: '16:00', value: 52, threshold: 50 },
    { time: '20:00', value: 49, threshold: 50 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Sensor Trends</h3>
        <p className="text-sm text-gray-500">Real-time monitoring with thresholds</p>
      </div>

      <Tabs defaultValue="vibration" className="mt-4">
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="vibration">Vibration</TabsTrigger>
          <TabsTrigger value="temperature">Temperature</TabsTrigger>
          <TabsTrigger value="pressure">Pressure</TabsTrigger>
        </TabsList>
        
        <TabsContent value="vibration" className="mt-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={vibrationData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 5]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgb(17 24 39)',
                    border: '1px solid rgb(55 65 81)',
                    borderRadius: '0.5rem',
                  }}
                />
                <ReferenceLine y={3.5} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Threshold', position: 'right' }} />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="temperature" className="mt-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[60, 95]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgb(17 24 39)',
                    border: '1px solid rgb(55 65 81)',
                    borderRadius: '0.5rem',
                  }}
                />
                <ReferenceLine y={85} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Threshold', position: 'right' }} />
                <Line type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="pressure" className="mt-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pressureData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[35, 60]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgb(17 24 39)',
                    border: '1px solid rgb(55 65 81)',
                    borderRadius: '0.5rem',
                  }}
                />
                <ReferenceLine y={50} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Threshold', position: 'right' }} />
                <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
