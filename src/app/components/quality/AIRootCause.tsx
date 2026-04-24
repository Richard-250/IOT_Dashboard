import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Sparkles, ThumbsUp, ThumbsDown } from 'lucide-react';

export function AIRootCause() {
  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-purple-500 bg-opacity-10 rounded-lg">
          <Sparkles className="w-5 h-5 text-purple-500" />
        </div>
        <div>
          <h3 className="text-lg">AI Root Cause Analysis</h3>
          <p className="text-sm text-gray-500">Conversational insights</p>
        </div>
      </div>

      {/* Question */}
      <div className="mb-4 p-4 rounded-lg bg-blue-500 bg-opacity-10 border border-blue-500">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
            <span className="text-white text-sm">Q</span>
          </div>
          <div className="flex-1">
            <p className="text-sm">Why did downtime spike 40% on October 15-16?</p>
          </div>
        </div>
      </div>

      {/* AI Response */}
      <div className="mb-4 p-4 rounded-lg bg-purple-500 bg-opacity-10 border border-purple-500">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 space-y-3">
            <p className="text-sm leading-relaxed">
              Analysis of 247 data points reveals <span className="text-purple-500">3 primary factors</span>:
            </p>
            
            <div className="space-y-2">
              <div className="p-3 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <div className="flex items-start gap-2">
                  <Badge className="bg-red-500 text-white text-xs shrink-0">Critical</Badge>
                  <div>
                    <p className="text-sm">
                      <strong>Hydraulic pump failure</strong> on DMP-089 caused 18.5 hrs downtime
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Predictive model flagged this 48hrs prior with 87% confidence
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <div className="flex items-start gap-2">
                  <Badge className="bg-orange-500 text-white text-xs shrink-0">High</Badge>
                  <div>
                    <p className="text-sm">
                      <strong>Parts delay</strong> for scheduled PM on 3 excavators
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Supplier lead time exceeded by 2 days - inventory below safety stock
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <div className="flex items-start gap-2">
                  <Badge className="bg-blue-500 text-white text-xs shrink-0">Medium</Badge>
                  <div>
                    <p className="text-sm">
                      <strong>Weather delays</strong> impacted Site B operations
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Heavy rain caused 4.2 hrs operational pause
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 rounded bg-green-500 bg-opacity-10 border border-green-500">
              <p className="text-sm text-green-600 dark:text-green-400">
                <strong>Recommendation:</strong> Implement predictive PM scheduling and increase critical parts safety stock from 5 to 8 units
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <span className="text-sm text-gray-500">Was this analysis helpful?</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <ThumbsUp className="w-4 h-4 mr-2" />
            Yes
          </Button>
          <Button variant="outline" size="sm">
            <ThumbsDown className="w-4 h-4 mr-2" />
            No
          </Button>
        </div>
      </div>
    </Card>
  );
}
