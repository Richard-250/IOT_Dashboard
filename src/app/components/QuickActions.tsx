import { Plus, FileText, Shuffle, Search, ClipboardList } from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner';

export function QuickActions() {
  const handleAction = (action: string) => {
    toast.success(`${action} dialog opened`);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="lg" className="rounded-full w-14 h-14 shadow-lg bg-blue-600 hover:bg-blue-700">
            <Plus className="w-6 h-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuItem onClick={() => handleAction('Create Work Order')}>
            <FileText className="w-4 h-4 mr-2" />
            Create Work Order
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAction('Reassign Asset')}>
            <Shuffle className="w-4 h-4 mr-2" />
            Reassign Asset
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAction('Start Investigation')}>
            <Search className="w-4 h-4 mr-2" />
            Start Investigation
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAction('Add Inspection')}>
            <ClipboardList className="w-4 h-4 mr-2" />
            Add Inspection
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
