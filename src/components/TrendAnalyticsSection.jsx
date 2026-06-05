import DashboardCard from "./common/DashboardCard";
import SectionTitle from "./common/SectionTitle";
import TimeFilter from "./common/TimeFilter";

import TrendChart from "./TrendChart";

function TrendAnalyticsSection() {
    return (
        <DashboardCard>

            <div className="flex justify-between items-center mb-5">

                <SectionTitle
                    title="Real-Time Environmental Intelligence"
                />

                <TimeFilter />

            </div>

            <TrendChart />

        </DashboardCard>
    );
}

export default TrendAnalyticsSection;