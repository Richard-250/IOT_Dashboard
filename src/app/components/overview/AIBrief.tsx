import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Sparkles, TrendingUp, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

export function AIBrief() {
  const insights = [
    {
      id: 1,
      severity: 'critical',
      title: 'DMP-089 Health Declining Rapidly',
      description: 'Predictive model shows 87% failure probability within 48hrs. Vibration levels exceed threshold by 240%.',
      action: 'Schedule immediate PM',
      impact: 'Prevent $45K downtime'
    },
    {
      id: 2,
      severity: 'warning',
      title: 'Site B Utilization 23% Below Target',
      description: '4 excavators idle for 6+ hours. Project timeline suggests demand exists.',
      action: 'Reassign to Site A',
      impact: 'Recover 18 productive hours'
    },
    {
      id: 3,
      severity: 'info',
      title: 'Fuel Efficiency Improved at Site C',
      description: 'New operator training showing 12% reduction in fuel consumption over 7 days.',
      action: 'Replicate across sites',
      impact: 'Save ~$8K/month'
    },
    {
      id: 4,
      severity: 'warning',
      title: 'Parts Inventory Risk - Hydraulic Pumps',
      description: '2 units in stock, but 3 assets showing early wear indicators.',
      action: 'Order parts now',
      impact: 'Avoid 3-day lead time delay'
    },
    {
      id: 5,
      severity: 'success',
      title: 'Compliance Score Reached 95%',
      description: 'All critical certifications renewed. 2 minor items pending.',
      action: 'Complete final inspections',
      impact: 'Achieve 100% by EOW'
    }
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-purple-500 bg-opacity-10 rounded-lg">
          <Sparkles className="w-5 h-5 text-purple-500" />
        </div>
        <div>
          <h3 className="text-lg">AI Insights</h3>
          <p className="text-xs text-gray-500">Top 5 risks & opportunities today</p>
        </div>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => {
          const severityConfig = {
            critical: { color: 'bg-red-500', icon: AlertTriangle, badge: 'Critical' },
            warning: { color: 'bg-orange-500', icon: TrendingUp, badge: 'Warning' },
            info: { color: 'bg-blue-500', icon: TrendingUp, badge: 'Opportunity' },
            success: { color: 'bg-green-500', icon: CheckCircle2, badge: 'Success' }
          };

          const config = severityConfig[insight.severity as keyof typeof severityConfig];
          const Icon = config.icon;

          return (
            <div
              key={insight.id}
              className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`p-1.5 ${config.color} bg-opacity-10 rounded-lg mt-0.5`}>
                  <Icon className={`w-4 h-4 ${config.color.replace('bg-', 'text-')}`} />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm leading-tight">{insight.title}</h4>
                    <Badge className={`${config.color} text-white text-xs shrink-0`}>
                      #{index + 1}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {insight.description}
                  </p>
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-blue-600 dark:text-blue-400">→ {insight.action}</span>
                      <span className="text-green-600 dark:text-green-400">{insight.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <Button variant="outline" className="w-full gap-2">
          View All AI Recommendations
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}
