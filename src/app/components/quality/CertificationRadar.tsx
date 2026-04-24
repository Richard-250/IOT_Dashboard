import { Card } from '../ui/card';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { Badge } from '../ui/badge';
import { AlertTriangle } from 'lucide-react';

export function CertificationRadar() {
  const data = [
    { category: 'Operator Certs', current: 95, target: 100 },
    { category: 'Equipment Permits', current: 88, target: 100 },
    { category: 'Safety Training', current: 100, target: 100 },
    { category: 'Env Compliance', current: 92, target: 100 },
    { category: 'Quality Audits', current: 85, target: 100 },
  ];

  const expiringItems = [
    { name: 'Operator Cert - OP-124', expires: '3 days' },
    { name: 'Equipment Permit - EXC-007', expires: '8 days' },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Certification/Permit Expiry</h3>
          <p className="text-sm text-gray-500">Compliance radar</p>
        </div>
        <Badge variant="outline" className="gap-1 text-orange-500">
          <AlertTriangle className="w-3 h-3" />
          2 Expiring
        </Badge>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid />
            <PolarAngleAxis dataKey="category" tick={{ fontSize: 10 }} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
            <Radar
              name="Current %"
              dataKey="current"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.3}
            />
            <Radar
              name="Target %"
              dataKey="target"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.1}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 space-y-2">
        <h4 className="text-sm">Expiring Soon</h4>
        {expiringItems.map((item, index) => (
          <div
            key={index}
            className="p-2 rounded-lg bg-orange-500 bg-opacity-10 border border-orange-500 text-xs"
          >
            <div className="flex items-center justify-between">
              <span>{item.name}</span>
              <span className="text-orange-500">in {item.expires}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
