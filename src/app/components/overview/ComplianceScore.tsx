import { Card } from '../ui/card';

export function ComplianceScore() {
  const score = 95;
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="p-4 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <h4 className="text-sm text-gray-500 mb-3">Compliance Score</h4>
      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          <svg className="transform -rotate-90 w-full h-full">
            <circle
              cx="64"
              cy="64"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200 dark:text-gray-700"
            />
            <circle
              cx="64"
              cy="64"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="text-green-500"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl">{score}%</span>
            <span className="text-xs text-gray-500">Target: 98%</span>
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-gray-500">Certifications</span>
          <span className="text-green-500">24/25</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Safety Checks</span>
          <span className="text-green-500">142/145</span>
        </div>
      </div>
    </Card>
  );
}
