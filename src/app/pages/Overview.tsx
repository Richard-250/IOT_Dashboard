import { LiveMap } from '../components/overview/LiveMap';
import { AssetStatusDonut } from '../components/overview/AssetStatusDonut';
import { UtilizationChart } from '../components/overview/UtilizationChart';
import { MTBFMetrics } from '../components/overview/MTBFMetrics';
import { FuelCostTrend } from '../components/overview/FuelCostTrend';
import { ComplianceScore } from '../components/overview/ComplianceScore';
import { UtilizationHeatmap } from '../components/overview/UtilizationHeatmap';
import { DowntimeByCause } from '../components/overview/DowntimeByCause';
import { AlertsTimeline } from '../components/overview/AlertsTimeline';
import { AIBrief } from '../components/overview/AIBrief';

export function Overview() {
  return (
    <div className="space-y-6">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-5 gap-4">
        <AssetStatusDonut />
        <UtilizationChart />
        <MTBFMetrics />
        <FuelCostTrend />
        <ComplianceScore />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Live Map */}
        <div className="col-span-2">
          <LiveMap />
        </div>

        {/* Right Column - AI Brief */}
        <div>
          <AIBrief />
        </div>
      </div>

      {/* Bottom Row - Charts */}
      <div className="grid grid-cols-3 gap-6">
        <UtilizationHeatmap />
        <DowntimeByCause />
        <AlertsTimeline />
      </div>
    </div>
  );
}
