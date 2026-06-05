import AICopilot from "./AICopilot";
import AlarmTable from "./AlarmTable";
import HealthRiskPanel from "./HealthRiskPanel";
import CompliancePanel from "./CompliancePanel";
import EnvironmentalScore from "./EnvironmentalScore";

function IntelligenceLayer() {
    return (
        <div className="grid grid-cols-5 gap-6 my-6">

            <AICopilot />

            <AlarmTable />

            <HealthRiskPanel />

            <CompliancePanel />

            <EnvironmentalScore />

        </div>
    );
}

export default IntelligenceLayer;