import { Card } from '../ui/card';

export function InspectionOutcomes() {
  const vendors = ['Caterpillar', 'Komatsu', 'Volvo', 'Hitachi'];
  const sites = ['Site A', 'Site B', 'Site C', 'Site D'];
  
  // Generate mock pass rates (80-100%)
  const data = vendors.map(vendor => 
    sites.map(() => Math.floor(Math.random() * 20) + 80)
  );

  const getColor = (value: number) => {
    if (value >= 95) return 'bg-green-500';
    if (value >= 90) return 'bg-blue-500';
    if (value >= 85) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="mb-4">
        <h3 className="text-lg">Inspection Outcomes</h3>
        <p className="text-sm text-gray-500">Pass rate % by vendor/site</p>
      </div>

      <div className="space-y-3">
        {/* Header */}
        <div className="grid grid-cols-5 gap-2 text-xs text-gray-500">
          <div></div>
          {sites.map(site => (
            <div key={site} className="text-center">{site}</div>
          ))}
        </div>

        {/* Heatmap Grid */}
        {vendors.map((vendor, vendorIndex) => (
          <div key={vendor} className="grid grid-cols-5 gap-2">
            <div className="text-sm py-2">{vendor}</div>
            {data[vendorIndex].map((value, siteIndex) => (
              <div
                key={siteIndex}
                className="group relative"
              >
                <div
                  className={`${getColor(value)} rounded p-3 text-white text-center text-sm cursor-pointer hover:opacity-80 transition-opacity`}
                >
                  {value}%
                </div>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                  {vendor} @ {sites[siteIndex]}: {value}%
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-xs">
        <span className="text-gray-500">Pass Rate:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded" />
          <span>{'<'}85%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded" />
          <span>85-90%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded" />
          <span>90-95%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded" />
          <span>{'>'}95%</span>
        </div>
      </div>
    </Card>
  );
}
