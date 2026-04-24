import { EnergyKPIs } from '../components/energy/EnergyKPIs';
import { EnergyIntensity } from '../components/energy/EnergyIntensity';
import { IdleEmissions } from '../components/energy/IdleEmissions';
import { GeneratorLoadDemand } from '../components/energy/GeneratorLoadDemand';
import { FuelTheftEvents } from '../components/energy/FuelTheftEvents';

export function Energy() {
  return (
    <div className="space-y-6">
      {/* Energy Specific KPIs */}
      <EnergyKPIs />

      {/* Main Grid */}
      <div className="grid grid-cols-2 gap-6">
        <EnergyIntensity />
        <IdleEmissions />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <GeneratorLoadDemand />
        <FuelTheftEvents />
      </div>
    </div>
  );
}
