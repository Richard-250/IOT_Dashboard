import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Trophy, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export function OperatorLeaderboard() {
  const operators = [
    { rank: 1, name: 'Operator A', id: 'OP-124', efficiency: 96.5, trend: [92, 93, 94, 95, 96, 96.5], change: 4.5, tasks: 142 },
    { rank: 2, name: 'Operator B', id: 'OP-087', efficiency: 94.2, trend: [90, 91, 92, 93, 94, 94.2], change: 4.2, tasks: 138 },
    { rank: 3, name: 'Operator C', id: 'OP-156', efficiency: 92.8, trend: [88, 89, 90, 91, 92, 92.8], change: 4.8, tasks: 135 },
    { rank: 4, name: 'Operator D', id: 'OP-203', efficiency: 91.5, trend: [93, 92, 91.5, 91, 91.2, 91.5], change: -1.5, tasks: 129 },
    { rank: 5, name: 'Operator E', id: 'OP-089', efficiency: 89.7, trend: [85, 86, 87, 88, 89, 89.7], change: 4.7, tasks: 124 },
    { rank: 6, name: 'Operator F', id: 'OP-145', efficiency: 88.3, trend: [90, 89, 88.5, 88, 88.2, 88.3], change: -1.7, tasks: 118 },
  ];

  const getRankBadge = (rank: number) => {
    const badges = {
      1: { color: 'bg-yellow-500', icon: Trophy },
      2: { color: 'bg-gray-400', icon: Trophy },
      3: { color: 'bg-orange-700', icon: Trophy }
    };
    return badges[rank as keyof typeof badges];
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Operator Leaderboard</h3>
        <p className="text-sm text-gray-500">Efficiency scores, rankings & trends</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-2">Rank</th>
              <th className="text-left py-3 px-2">Operator</th>
              <th className="text-left py-3 px-2">ID</th>
              <th className="text-left py-3 px-2">Efficiency</th>
              <th className="text-left py-3 px-2">7-Day Trend</th>
              <th className="text-left py-3 px-2">Change</th>
              <th className="text-left py-3 px-2">Tasks</th>
            </tr>
          </thead>
          <tbody>
            {operators.map((operator) => {
              const badge = getRankBadge(operator.rank);
              const trendData = operator.trend.map(value => ({ value }));
              
              return (
                <tr
                  key={operator.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <span>#{operator.rank}</span>
                      {badge && (
                        <Badge className={`${badge.color} text-white w-6 h-6 p-0 flex items-center justify-center`}>
                          {badge.icon && <badge.icon className="w-3 h-3" />}
                        </Badge>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-2">{operator.name}</td>
                  <td className="py-3 px-2 text-gray-500">{operator.id}</td>
                  <td className="py-3 px-2">
                    <span className={
                      operator.efficiency >= 95 ? 'text-green-500' :
                      operator.efficiency >= 90 ? 'text-blue-500' :
                      'text-orange-500'
                    }>
                      {operator.efficiency}%
                    </span>
                  </td>
                  <td className="py-3 px-2">
                    <div className="w-24 h-8">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData}>
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke={operator.change > 0 ? '#10b981' : '#ef4444'}
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-1">
                      {operator.change > 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                      <span className={operator.change > 0 ? 'text-green-500' : 'text-red-500'}>
                        {operator.change > 0 ? '+' : ''}{operator.change}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-gray-500">{operator.tasks}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
