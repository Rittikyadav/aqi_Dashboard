import {
    FaRobot,
    FaBrain,
    FaLightbulb,
    FaChartLine,
    FaExclamationTriangle,
    FaLeaf,
    FaBolt,
    FaCheckCircle,
} from "react-icons/fa";

function AIInsights() {
    return (
        <div className="space-y-6">

            {/* HEADER */}

            <div className="card p-6">

                <div className="flex justify-between items-center">

                    <div>

                        <h1
                            className="text-3xl font-bold"
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            AI Environmental Copilot
                        </h1>

                        <p
                            className="mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Advanced environmental intelligence powered by AI.
                        </p>

                    </div>

                    <div
                        className="px-4 py-2 rounded-xl"
                        style={{
                            background: "#22c55e20",
                            color: "#22c55e",
                        }}
                    >
                        AI ONLINE
                    </div>

                </div>

            </div>

            {/* KPI */}

            <div className="grid grid-cols-4 gap-6">

                <div className="card p-5">

                    <FaBrain
                        size={24}
                        color="#8b5cf6"
                    />

                    <div className="text-4xl font-bold mt-4">
                        94%
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AI Confidence
                    </div>

                </div>

                <div className="card p-5">

                    <FaChartLine
                        size={24}
                        color="#06b6d4"
                    />

                    <div className="text-4xl font-bold mt-4">
                        +8
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AQI Forecast
                    </div>

                </div>

                <div className="card p-5">

                    <FaBolt
                        size={24}
                        color="#f59e0b"
                    />

                    <div className="text-4xl font-bold mt-4">
                        3
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Active Insights
                    </div>

                </div>

                <div className="card p-5">

                    <FaCheckCircle
                        size={24}
                        color="#22c55e"
                    />

                    <div className="text-4xl font-bold mt-4">
                        12
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Recommendations
                    </div>

                </div>

            </div>

            {/* MAIN GRID */}

            <div className="grid grid-cols-3 gap-6">

                {/* ROOT CAUSE */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-4">

                        <FaBrain color="#8b5cf6" />

                        <h2 className="font-semibold">
                            Root Cause Analysis
                        </h2>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >

                        <div className="text-red-500 font-semibold">
                            Dominant Pollutant
                        </div>

                        <div className="text-2xl font-bold mt-2">
                            PM2.5
                        </div>

                        <div
                            className="mt-3"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Source likely linked to material handling and dust generation.
                        </div>

                    </div>

                </div>

                {/* FORECAST */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-4">

                        <FaChartLine color="#06b6d4" />

                        <h2 className="font-semibold">
                            Forecast Engine
                        </h2>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >

                        <div className="text-cyan-500 font-semibold">
                            Prediction
                        </div>

                        <div className="text-2xl font-bold mt-2">
                            AQI 136
                        </div>

                        <div
                            className="mt-3"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Expected within next 2 hours.
                        </div>

                    </div>

                </div>

                {/* ALERTS */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-4">

                        <FaExclamationTriangle
                            color="#f59e0b"
                        />

                        <h2 className="font-semibold">
                            Active Alerts
                        </h2>

                    </div>

                    <div className="space-y-3">

                        <div
                            className="rounded-xl p-3"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            VOC Trending Up
                        </div>

                        <div
                            className="rounded-xl p-3"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            PM2.5 Forecast Rise
                        </div>

                    </div>

                </div>

            </div>

            {/* AI RECOMMENDATIONS */}

            <div className="card p-6">

                <div className="flex items-center gap-2 mb-5">

                    <FaLightbulb
                        color="#22c55e"
                    />

                    <h2 className="text-xl font-semibold">
                        AI Recommendations
                    </h2>

                </div>

                <div className="space-y-4">

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Increase dust suppression near conveyor transfer stations.
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Inspect PM2.5 hotspot detected in material handling zone.
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Schedule preventive cleaning during low production periods.
                    </div>

                </div>

            </div>

            {/* TIMELINE */}

            <div className="card p-6">

                <div className="flex items-center gap-2 mb-5">

                    <FaRobot
                        color="#8b5cf6"
                    />

                    <h2 className="text-xl font-semibold">
                        AI Decision Timeline
                    </h2>

                </div>

                <div className="space-y-4">

                    <div>
                        14:12 — PM2.5 anomaly detected
                    </div>

                    <div>
                        14:18 — AQI trend change identified
                    </div>

                    <div>
                        14:22 — Forecast engine triggered
                    </div>

                    <div>
                        14:25 — Root cause analysis completed
                    </div>

                    <div>
                        14:27 — Recommendation generated
                    </div>

                </div>

            </div>

            {/* AI SUMMARY */}

            <div className="card p-6">

                <div className="flex items-center gap-2 mb-4">

                    <FaLeaf color="#22c55e" />

                    <h2 className="text-xl font-semibold">
                        Executive AI Summary
                    </h2>

                </div>

                <div
                    className="rounded-xl p-5"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    Environmental conditions remain stable. PM2.5 remains the primary contributor to AQI variability. Current forecasts indicate moderate AQI increase over the next 2 hours. Recommended mitigation actions can reduce projected impact by approximately 12%.
                </div>

            </div>

        </div>
    );
}

export default AIInsights;