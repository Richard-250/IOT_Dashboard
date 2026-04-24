import { FleetTrackerMap } from '../components/operations/FleetTrackerMap';
import { OperationsKPIs } from '../components/operations/OperationsKPIs';
import { IdleVsProductiveTime } from '../components/operations/IdleVsProductiveTime';
import { FuelBurnCost } from '../components/operations/FuelBurnCost';
import { ProjectAssignmentKanban } from '../components/operations/ProjectAssignmentKanban';
import { AssetStatusTable } from '../components/operations/AssetStatusTable';

export function Operations() {
  return (
    <div className="space-y-6">
      {/* Operations Specific KPIs */}
      <OperationsKPIs />

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Fleet Tracker */}
        <div className="col-span-2">
          <FleetTrackerMap />
        </div>

        {/* Right Column - Charts */}
        <div className="space-y-6">
          <IdleVsProductiveTime />
          <FuelBurnCost />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-6">
        <ProjectAssignmentKanban />
        <AssetStatusTable />
      </div>
    </div>
  );
}
