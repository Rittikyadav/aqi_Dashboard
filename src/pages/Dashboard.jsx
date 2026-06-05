import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import SystemStatus from "../components/SystemStatus";
import LiveStatusBar from "../components/LiveStatusBar";

import MetricCard from "../components/MetricCard";

import CommandCenter from "../components/CommandCenter";
import TrendAnalyticsSection from "../components/TrendAnalyticsSection";
import IntelligenceLayer from "../components/IntelligenceLayer";
import AdvancedIntelligence from "../components/AdvancedIntelligence";

import EnvironmentalTimeline from "../components/EnvironmentalTimeline";

import PageTransition from "../components/PageTransition";

import { metrics } from "../data/mockData";

function Dashboard() {
    return (
        <PageTransition>

            <div
                className="flex min-h-screen transition-all duration-300"
                style={{
                    background: "var(--bg-primary)",
                    color: "var(--text-primary)",
                }}
            >

                <Sidebar />

                <div className="flex-1 p-6 overflow-auto">

                    <Header />

                    <SystemStatus />

                    <LiveStatusBar />

                    {/* KPI CARDS */}

                    <div className="grid grid-cols-4 gap-4 mb-6">

                        {metrics.map((item) => (
                            <MetricCard
                                key={item.title}
                                title={item.title}
                                value={item.value}
                                unit={item.unit}
                            />
                        ))}

                    </div>

                    {/* COMMAND CENTER */}

                    <CommandCenter />

                    {/* TREND ANALYTICS */}

                    <TrendAnalyticsSection />

                    {/* INTELLIGENCE LAYER */}

                    <IntelligenceLayer />

                    {/* ADVANCED INTELLIGENCE */}

                    <AdvancedIntelligence />

                    {/* ENVIRONMENTAL TIMELINE */}

                    <div className="mb-6">
                        <EnvironmentalTimeline />
                    </div>

                </div>

            </div>

        </PageTransition>
    );
}

export default Dashboard;
