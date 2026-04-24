import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Bell, AlertTriangle, Info, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';

export function NotificationCenter() {
  const [open, setOpen] = useState(false);

  const notifications = [
    {
      id: 1,
      type: 'critical',
      title: 'DMP-089 Critical Failure Risk',
      message: 'Hydraulic pump showing 87% failure probability within 48hrs',
      time: '2 min ago',
      read: false
    },
    {
      id: 2,
      type: 'warning',
      title: 'Parts Inventory Low',
      message: 'Hydraulic pumps: 2 units remaining, below safety stock',
      time: '15 min ago',
      read: false
    },
    {
      id: 3,
      type: 'warning',
      title: 'Site B Utilization Below Target',
      message: '4 excavators idle for 6+ hours',
      time: '1 hour ago',
      read: false
    },
    {
      id: 4,
      type: 'info',
      title: 'PM Scheduled',
      message: 'Preventive maintenance for EXC-007 scheduled for tomorrow',
      time: '2 hours ago',
      read: true
    },
    {
      id: 5,
      type: 'success',
      title: 'Work Order Completed',
      message: 'WO-1237 for GEN-012 marked as complete',
      time: '3 hours ago',
      read: true
    },
    {
      id: 6,
      type: 'critical',
      title: 'Zone Violation Detected',
      message: 'Unauthorized access detected in restricted Zone A',
      time: '4 hours ago',
      read: true
    },
    {
      id: 7,
      type: 'info',
      title: 'Certification Expiring',
      message: 'Operator Cert - OP-124 expires in 3 days',
      time: '5 hours ago',
      read: true
    },
    {
      id: 8,
      type: 'success',
      title: 'Fuel Efficiency Improved',
      message: 'Site C achieved 12% reduction in fuel consumption',
      time: '6 hours ago',
      read: true
    },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-red-500 bg-opacity-10 border-red-500';
      case 'warning':
        return 'bg-orange-500 bg-opacity-10 border-orange-500';
      case 'success':
        return 'bg-green-500 bg-opacity-10 border-green-500';
      default:
        return 'bg-blue-500 bg-opacity-10 border-blue-500';
    }
  };

  const handleAcknowledge = (id: number, title: string) => {
    toast.success(`Acknowledged: ${title}`);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-600 text-xs">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:w-[480px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Notifications</span>
            <Badge variant="outline">{unreadCount} unread</Badge>
          </SheetTitle>
        </SheetHeader>
        
        <div className="mt-6 space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 rounded-lg border transition-all ${
                notification.read 
                  ? 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 opacity-60' 
                  : `${getBgColor(notification.type)} border`
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm">{notification.title}</h4>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0 mt-1" />
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {notification.message}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{notification.time}</span>
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs"
                        onClick={() => handleAcknowledge(notification.id, notification.title)}
                      >
                        Acknowledge
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button variant="outline" className="w-full">
            View All Notifications
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
