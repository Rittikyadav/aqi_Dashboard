import AQIGauge from "./AQIGauge";
import PollutionSourceChart from "./PollutionSourceChart";
import AIAnalystPanel from "./AIAnalystPanel";

import DashboardCard from "./common/DashboardCard";
import SectionTitle from "./common/SectionTitle";
import Grid3 from "./common/Grid3";

function CommandCenter() {
    return (
        <Grid3 className="mb-6">

            {/* AQI */}

            <DashboardCard>

                <SectionTitle
                    title="AQI Health Status"
                />

                <AQIGauge />

            </DashboardCard>

            {/* POLLUTION */}

            <DashboardCard>

                <SectionTitle
                    title="Pollution Attribution"
                />

                <PollutionSourceChart />

            </DashboardCard>

            {/* AI */}

            <DashboardCard>

                <SectionTitle
                    title="AI Environmental Analyst"
                />

                <AIAnalystPanel />

            </DashboardCard>

        </Grid3>
    );
}

export default CommandCenter;