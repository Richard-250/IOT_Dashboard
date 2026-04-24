import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Play, RotateCcw } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export function WhatIfSimulator() {
  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">What-If Simulator</h3>
        <p className="text-sm text-gray-500">Predict impact of reassignments</p>
      </div>

      {/* Scenario Builder */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="text-sm text-gray-500 mb-2 block">Scenario</label>
          <Select defaultValue="reassign">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reassign">Reassign 3 excavators to Site B</SelectItem>
              <SelectItem value="shift">Change shift pattern</SelectItem>
              <SelectItem value="maintenance">Schedule PM during low demand</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm text-gray-500 mb-2 block">From Site</label>
            <Select defaultValue="site-a">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="site-a">Site A</SelectItem>
                <SelectItem value="site-b">Site B</SelectItem>
                <SelectItem value="site-c">Site C</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm text-gray-500 mb-2 block">To Site</label>
            <Select defaultValue="site-b">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="site-a">Site A</SelectItem>
                <SelectItem value="site-b">Site B</SelectItem>
                <SelectItem value="site-c">Site C</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button className="w-full gap-2">
          <Play className="w-4 h-4" />
          Run Simulation
        </Button>
      </div>

      {/* Predicted Impact */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm">Predicted Impact</h4>
          <Button variant="ghost" size="sm">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Site A Utilization</p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg">68%</span>
                <span className="text-sm text-red-500">-15%</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Site B Utilization</p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg">78%</span>
                <span className="text-sm text-green-500">+25%</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Overall Throughput</p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg">+8.5%</span>
                <Badge className="bg-green-500 text-white text-xs">Improved</Badge>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Transport Cost</p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg">+$2.4K</span>
                <Badge className="bg-orange-500 text-white text-xs">Increased</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-blue-500 bg-opacity-10 border border-blue-500">
          <p className="text-sm text-blue-600 dark:text-blue-400">
            <strong>Net Impact:</strong> +$12.8K revenue increase with $2.4K transport cost. 
            Recommended to proceed.
          </p>
        </div>

        <Button variant="outline" className="w-full">
          Apply This Change
        </Button>
      </div>
    </Card>
  );
}
