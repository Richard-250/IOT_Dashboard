import { QualityKPIs } from '../components/quality/QualityKPIs';
import { InspectionOutcomes } from '../components/quality/InspectionOutcomes';
import { RootCausePareto } from '../components/quality/RootCausePareto';
import { PPEViolations } from '../components/quality/PPEViolations';
import { CertificationRadar } from '../components/quality/CertificationRadar';
import { AIRootCause } from '../components/quality/AIRootCause';
import { WhatIfSimulator } from '../components/quality/WhatIfSimulator';
import { ExecutiveSummary } from '../components/quality/ExecutiveSummary';

export function Quality() {
  return (
    <div className="space-y-6">
      {/* Quality Specific KPIs */}
      <QualityKPIs />

      {/* Top Row */}
      <div className="grid grid-cols-3 gap-6">
        <InspectionOutcomes />
        <RootCausePareto />
        <PPEViolations />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-3 gap-6">
        <CertificationRadar />
        <div className="col-span-2">
          <AIRootCause />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 gap-6">
        <WhatIfSimulator />
        <ExecutiveSummary />
      </div>
    </div>
  );
}
