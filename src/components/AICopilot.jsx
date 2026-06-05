import {
    FaRobot,
    FaBrain,
    FaChartLine,
    FaExclamationTriangle,
    FaLightbulb,
} from "react-icons/fa";

function AICopilot() {
    return (
        <div className="card p-5 h-full">

            {/* HEADER */}

            <div className="flex justify-between items-center mb-5">

                <div className="flex items-center gap-3">

                    <div
                        className="p-3 rounded-xl"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <FaRobot
                            size={20}
                            color="var(--accent)"
                        />
                    </div>

                    <div>

                        <h2
                            className="font-semibold text-xl"
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            AI Environmental Copilot
                        </h2>

                        <div
                            className="text-sm"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Real-Time Environmental Intelligence
                        </div>

                    </div>

                </div>

                <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                        background: "#22c55e",
                        color: "#fff",
                    }}
                >
                    ONLINE
                </span>

            </div>

            {/* AI ANALYSIS */}

            <div
                className="rounded-xl p-4 mb-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-2">

                    <FaBrain color="#8b5cf6" />

                    <span
                        className="font-medium"
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Root Cause Analysis
                    </span>

                </div>

                <div
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    PM2.5 increase appears linked to material handling operations and localized dust generation.
                </div>

            </div>

            {/* FORECAST */}

            <div
                className="rounded-xl p-4 mb-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-2">

                    <FaChartLine color="#06b6d4" />

                    <span
                        className="font-medium"
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Forecast Engine
                    </span>

                </div>

                <div
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    AQI expected to increase by approximately 8 points within the next 2 hours.
                </div>

            </div>

            {/* ALERT */}

            <div
                className="rounded-xl p-4 mb-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-2">

                    <FaExclamationTriangle color="#f59e0b" />

                    <span
                        className="font-medium"
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Active Alert
                    </span>

                </div>

                <div
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    VOC levels are trending upward. Monitor closely over the next 30 minutes.
                </div>

            </div>

            {/* RECOMMENDATION */}

            <div
                className="rounded-xl p-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-2">

                    <FaLightbulb color="#22c55e" />

                    <span
                        className="font-medium"
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Recommendation
                    </span>

                </div>

                <div
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    Activate dust suppression near conveyor transfer points to reduce PM2.5 concentration.
                </div>

            </div>

            {/* CONFIDENCE */}

            <div className="mt-5">

                <div className="flex justify-between mb-2">

                    <span
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AI Confidence
                    </span>

                    <span
                        style={{
                            color: "var(--accent)",
                        }}
                    >
                        94%
                    </span>

                </div>

                <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div
                        className="h-full"
                        style={{
                            width: "94%",
                            background: "var(--accent)",
                        }}
                    />
                </div>

            </div>

            {/* TIMELINE */}

            <div
                className="rounded-xl p-4 mt-5"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div
                    className="font-medium mb-3"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    AI Timeline
                </div>

                <div
                    className="space-y-2 text-sm"
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    <div>14:12 PM2.5 spike detected</div>
                    <div>14:18 AQI trend changed</div>
                    <div>14:24 Forecast triggered</div>
                    <div>14:27 Recommendation generated</div>
                </div>

            </div>

        </div>
    );
}

export default AICopilot;