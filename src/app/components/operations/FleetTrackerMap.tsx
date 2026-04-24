import { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { MapPin, Navigation, Lock, Unlock, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export function FleetTrackerMap() {
  const [selectedAsset, setSelectedAsset] = useState<number | null>(null);

  const assets = [
    { id: 1, name: 'DMP-045', type: 'Dump Truck', lat: 30, lng: 25, status: 'working', eta: '12 min', lastSeen: '2s ago', route: true },
    { id: 2, name: 'DMP-089', type: 'Dump Truck', lat: 50, lng: 40, status: 'en-route', eta: '8 min', lastSeen: '5s ago', route: true },
    { id: 3, name: 'EXC-001', type: 'Excavator', lat: 70, lng: 65, status: 'working', eta: '-', lastSeen: '1s ago', route: false },
    { id: 4, name: 'LDR-023', type: 'Loader', lat: 25, lng: 55, status: 'idle', eta: '-', lastSeen: '45s ago', route: false },
    { id: 5, name: 'DMP-102', type: 'Dump Truck', lat: 60, lng: 30, status: 'planned', eta: '15 min', lastSeen: '3s ago', route: true },
  ];

  const handleAction = (action: string, assetName: string) => {
    toast.success(`${action} for ${assetName}`);
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Fleet Tracker</h3>
          <p className="text-sm text-gray-500">Real-time location, ETA & routes</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Live Tracking
          </Badge>
          <Button variant="outline" size="sm">
            <Navigation className="w-4 h-4 mr-2" />
            Center View
          </Button>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-96 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
        {/* Grid Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <pattern id="fleet-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#fleet-grid)" />
        </svg>

        {/* Routes */}
        {assets.filter(a => a.route).map((asset) => (
          <svg key={`route-${asset.id}`} className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d={`M ${asset.lng}% ${asset.lat}% Q ${asset.lng + 10}% ${asset.lat - 10}%, ${asset.lng + 20}% ${asset.lat + 5}%`}
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
              opacity="0.5"
            />
          </svg>
        ))}

        {/* Assets */}
        {assets.map((asset) => {
          const statusColor = 
            asset.status === 'working' ? 'bg-green-500' :
            asset.status === 'en-route' ? 'bg-blue-500' :
            asset.status === 'idle' ? 'bg-yellow-500' :
            'bg-gray-500';

          const isSelected = selectedAsset === asset.id;

          return (
            <div
              key={asset.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
              style={{ left: `${asset.lng}%`, top: `${asset.lat}%` }}
              onClick={() => setSelectedAsset(asset.id)}
            >
              {/* Pulse Effect for Moving Assets */}
              {asset.status === 'en-route' && (
                <div className={`absolute inset-0 ${statusColor} rounded-full animate-ping opacity-75`} />
              )}
              
              {/* Asset Marker */}
              <div className={`relative w-10 h-10 ${statusColor} rounded-full border-2 border-white dark:border-gray-900 shadow-lg flex items-center justify-center`}>
                <MapPin className="w-5 h-5 text-white" />
              </div>

              {/* Asset Info Popup */}
              {isSelected && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 w-64 border border-gray-200 dark:border-gray-700 z-20">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{asset.name}</span>
                      <Badge className={`${statusColor} text-white text-xs`}>
                        {asset.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">{asset.type}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">ETA</span>
                        <p className="text-blue-500">{asset.eta}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Last Seen</span>
                        <p className="text-green-500">{asset.lastSeen}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 text-xs"
                        onClick={() => handleAction('Lock asset', asset.name)}
                      >
                        <Lock className="w-3 h-3 mr-1" />
                        Lock
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 text-xs"
                        onClick={() => handleAction('Message sent', asset.name)}
                      >
                        <MessageSquare className="w-3 h-3 mr-1" />
                        Message
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Asset Label */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                {asset.name}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full" />
          <span className="text-gray-600 dark:text-gray-400">Working</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full" />
          <span className="text-gray-600 dark:text-gray-400">En-route</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
          <span className="text-gray-600 dark:text-gray-400">Idle</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-500 rounded-full" />
          <span className="text-gray-600 dark:text-gray-400">Planned</span>
        </div>
      </div>
    </Card>
  );
}
