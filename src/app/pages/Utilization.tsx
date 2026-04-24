import { UtilizationKPIs } from '../components/utilization/UtilizationKPIs';
import { OEEBySite } from '../components/utilization/OEEBySite';
import { ShiftComparison } from '../components/utilization/ShiftComparison';
import { JobCategoryThroughput } from '../components/utilization/JobCategoryThroughput';
import { BottleneckAnalyzer } from '../components/utilization/BottleneckAnalyzer';
import { OperatorLeaderboard } from '../components/utilization/OperatorLeaderboard';

export function Utilization() {
  return (
    <div className="space-y-6">
      {/* Utilization Specific KPIs */}
      <UtilizationKPIs />

      {/* Top Row */}
      <div className="grid grid-cols-2 gap-6">
        <OEEBySite />
        <ShiftComparison />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-2 gap-6">
        <JobCategoryThroughput />
        <BottleneckAnalyzer />
      </div>

      {/* Bottom Row */}
      <OperatorLeaderboard />
    </div>
  );
}
