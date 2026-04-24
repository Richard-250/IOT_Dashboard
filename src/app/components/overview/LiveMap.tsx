import { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { MapPin, Navigation, Zap, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';

export function LiveMap() {
  const [selectedAsset, setSelectedAsset] = useState<number | null>(null);

  const assets = [
    { id: 1, name: 'EXC-001', type: 'Excavator', lat: 35, lng: 25, status: 'active', health: 95 },
    { id: 2, name: 'DMP-045', type: 'Dump Truck', lat: 45, lng: 35, status: 'active', health: 88 },
    { id: 3, name: 'LDR-023', type: 'Loader', lat: 55, lng: 45, status: 'idle', health: 92 },
    { id: 4, name: 'EXC-007', type: 'Excavator', lat: 30, lng: 60, status: 'active', health: 76 },
    { id: 5, name: 'DMP-089', type: 'Dump Truck', lat: 70, lng: 30, status: 'warning', health: 45 },
    { id: 6, name: 'GEN-012', type: 'Generator', lat: 65, lng: 70, status: 'active', health: 98 },
    { id: 7, name: 'DOZ-031', type: 'Dozer', lat: 25, lng: 50, status: 'offline', health: 0 },
    { id: 8, name: 'LDR-056', type: 'Loader', lat: 80, lng: 55, status: 'active', health: 85 },
  ];

  const geofences = [
    { id: 1, name: 'Mining Zone A', x: 20, y: 20, width: 35, height: 40 },
    { id: 2, name: 'Processing Area', x: 60, y: 60, width: 30, height: 25 },
  ];

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg">Live Asset Map</h3>
          <p className="text-sm text-gray-500">Real-time location tracking</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Live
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
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Geofences */}
        {geofences.map((zone) => (
          <div
            key={zone.id}
            className="absolute border-2 border-dashed border-blue-500 rounded-lg bg-blue-500 bg-opacity-5"
            style={{
              left: `${zone.x}%`,
              top: `${zone.y}%`,
              width: `${zone.width}%`,
              height: `${zone.height}%`,
            }}
          >
            <span className="absolute top-2 left-2 text-xs bg-blue-600 text-white px-2 py-1 rounded">
              {zone.name}
            </span>
          </div>
        ))}

        {/* Assets */}
        {assets.map((asset) => {
          const statusColor = 
            asset.status === 'active' ? 'bg-green-500' :
            asset.status === 'idle' ? 'bg-yellow-500' :
            asset.status === 'warning' ? 'bg-orange-500' :
            'bg-gray-500';

          const isSelected = selectedAsset === asset.id;

          return (
            <div
              key={asset.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{ left: `${asset.lng}%`, top: `${asset.lat}%` }}
              onClick={() => setSelectedAsset(asset.id)}
            >
              {/* Pulse Effect for Active Assets */}
              {asset.status === 'active' && (
                <div className={`absolute inset-0 ${statusColor} rounded-full animate-ping opacity-75`} />
              )}
              
              {/* Asset Marker */}
              <div className={`relative w-8 h-8 ${statusColor} rounded-full border-2 border-white dark:border-gray-900 shadow-lg flex items-center justify-center`}>
                {asset.status === 'warning' && <AlertTriangle className="w-4 h-4 text-white" />}
                {asset.status === 'active' && <Zap className="w-4 h-4 text-white" />}
                {asset.status === 'idle' && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>

              {/* Asset Info Popup */}
              {isSelected && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-3 w-48 border border-gray-200 dark:border-gray-700 z-10">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{asset.name}</span>
                      <Badge className={`${statusColor} text-white text-xs`}>
                        {asset.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">{asset.type}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Health</span>
                      <span className={asset.health > 70 ? 'text-green-500' : asset.health > 50 ? 'text-orange-500' : 'text-red-500'}>
                        {asset.health}%
                      </span>
                    </div>
                    <Button size="sm" className="w-full text-xs">
                      View Details
                    </Button>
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
          <span className="text-gray-600 dark:text-gray-400">Active ({assets.filter(a => a.status === 'active').length})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
          <span className="text-gray-600 dark:text-gray-400">Idle ({assets.filter(a => a.status === 'idle').length})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full" />
          <span className="text-gray-600 dark:text-gray-400">Warning ({assets.filter(a => a.status === 'warning').length})</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-500 rounded-full" />
          <span className="text-gray-600 dark:text-gray-400">Offline ({assets.filter(a => a.status === 'offline').length})</span>
        </div>
      </div>
    </Card>
  );
}
