import { useEffect, useState } from 'react';
import { Badge } from './ui/badge';
import { Activity } from 'lucide-react';

export function LiveUpdateBadge() {
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const timeAgo = () => {
    const seconds = Math.floor((new Date().getTime() - lastUpdate.getTime()) / 1000);
    if (seconds < 10) return 'Just now';
    if (seconds < 60) return `${seconds}s ago`;
    return `${Math.floor(seconds / 60)}m ago`;
  };

  return (
    <Badge variant="outline" className="gap-2 bg-green-500 bg-opacity-10 border-green-500 text-green-500">
      <Activity className="w-3 h-3 animate-pulse" />
      <span className="text-xs">Live • Updated {timeAgo()}</span>
    </Badge>
  );
}
