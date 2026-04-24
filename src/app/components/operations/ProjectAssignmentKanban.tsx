import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';

export function ProjectAssignmentKanban() {
  const columns = [
    {
      title: 'Planned',
      color: 'bg-gray-500',
      items: [
        { id: 1, name: 'EXC-015', project: 'Site A - Excavation', priority: 'low' },
        { id: 2, name: 'DMP-120', project: 'Site C - Hauling', priority: 'medium' },
      ]
    },
    {
      title: 'En-route',
      color: 'bg-blue-500',
      items: [
        { id: 3, name: 'DMP-045', project: 'Site B - Transport', priority: 'high', eta: '12 min' },
        { id: 4, name: 'LDR-033', project: 'Site A - Loading', priority: 'medium', eta: '8 min' },
      ]
    },
    {
      title: 'Working',
      color: 'bg-green-500',
      items: [
        { id: 5, name: 'EXC-001', project: 'Site B - Mining', priority: 'high', duration: '2.5 hrs' },
        { id: 6, name: 'DOZ-018', project: 'Site D - Grading', priority: 'medium', duration: '1.2 hrs' },
        { id: 7, name: 'GEN-012', project: 'Site A - Power', priority: 'low', duration: '4.8 hrs' },
      ]
    },
    {
      title: 'Done',
      color: 'bg-purple-500',
      items: [
        { id: 8, name: 'DMP-089', project: 'Site C - Completed', priority: 'high', completed: '2h ago' },
      ]
    },
  ];

  const priorityColors = {
    low: 'bg-gray-500',
    medium: 'bg-orange-500',
    high: 'bg-red-500'
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Project Assignments</h3>
          <p className="text-sm text-gray-500">Asset workflow status</p>
        </div>
        <Button variant="outline" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Assign Asset
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {columns.map((column) => (
          <div key={column.title} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 ${column.color} rounded-full`} />
                <h4 className="text-sm">{column.title}</h4>
              </div>
              <Badge variant="outline" className="text-xs">
                {column.items.length}
              </Badge>
            </div>
            <div className="space-y-2">
              {column.items.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-sm">{item.name}</span>
                    <Badge className={`${priorityColors[item.priority as keyof typeof priorityColors]} text-white text-xs`}>
                      {item.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{item.project}</p>
                  {item.eta && (
                    <p className="text-xs text-blue-500">ETA: {item.eta}</p>
                  )}
                  {item.duration && (
                    <p className="text-xs text-green-500">Duration: {item.duration}</p>
                  )}
                  {item.completed && (
                    <p className="text-xs text-gray-500">Completed: {item.completed}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
