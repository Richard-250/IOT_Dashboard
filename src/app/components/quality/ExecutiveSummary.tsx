import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Download, FileText, Mail } from 'lucide-react';
import { Badge } from '../ui/badge';

export function ExecutiveSummary() {
  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Weekly Executive Summary</h3>
        <p className="text-sm text-gray-500">Auto-generated PDF preview</p>
      </div>

      {/* PDF Preview Card */}
      <div className="p-6 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 mb-4">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-600 rounded-lg">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="mb-2">Fleet Operations Summary</h4>
            <p className="text-sm text-gray-500 mb-3">Week of Oct 13-19, 2025</p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900">
                <span className="text-gray-500">Total Active Assets</span>
                <span>247</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900">
                <span className="text-gray-500">Avg Utilization</span>
                <Badge className="bg-green-500 text-white">73.4%</Badge>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900">
                <span className="text-gray-500">Total Downtime</span>
                <span className="text-orange-500">142.5 hrs</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900">
                <span className="text-gray-500">Fuel Efficiency</span>
                <Badge className="bg-blue-500 text-white">+12% improved</Badge>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900">
                <span className="text-gray-500">Safety Incidents</span>
                <span className="text-green-500">2 (within target)</span>
              </div>
            </div>

            <div className="mt-4 p-3 rounded bg-purple-500 bg-opacity-10 border border-purple-500">
              <p className="text-sm text-purple-600 dark:text-purple-400">
                <strong>Key Insight:</strong> Predictive maintenance prevented 3 critical failures, 
                saving est. $135K in emergency repairs
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button className="flex-1 gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
        <Button variant="outline" className="flex-1 gap-2">
          <Mail className="w-4 h-4" />
          Email Report
        </Button>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Report Generated</span>
          <span>Oct 19, 2025 at 8:00 AM</span>
        </div>
        <div className="flex items-center justify-between text-sm mt-1">
          <span className="text-gray-500">Next Report</span>
          <span className="text-blue-500">Oct 26, 2025 at 8:00 AM</span>
        </div>
      </div>
    </Card>
  );
}
