import { MaintenanceKPIs } from '../components/maintenance/MaintenanceKPIs';
import { HealthScoresGrid } from '../components/maintenance/HealthScoresGrid';
import { SensorTrends } from '../components/maintenance/SensorTrends';
import { FailureProbability } from '../components/maintenance/FailureProbability';
import { WorkOrdersBacklog } from '../components/maintenance/WorkOrdersBacklog';
import { PartsInventory } from '../components/maintenance/PartsInventory';

export function Maintenance() {
  return (
    <div className="space-y-6">
      {/* Maintenance Specific KPIs */}
      <MaintenanceKPIs />

      {/* Top Row */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <HealthScoresGrid />
        </div>
        <FailureProbability />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-2 gap-6">
        <SensorTrends />
        <PartsInventory />
      </div>

      {/* Bottom Row */}
      <WorkOrdersBacklog />
    </div>
  );
}
