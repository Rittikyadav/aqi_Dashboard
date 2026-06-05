import {
    FaBrain,
    FaMapMarkerAlt,
    FaBullseye,
    FaLightbulb,
    FaChartLine,
} from "react-icons/fa";

function RootCausePanel() {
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
                        <FaBrain
                            size={20}
                            color="#8b5cf6"
                        />
                    </div>

                    <div>

                        <h2
                            className="text-xl font-semibold"
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            Root Cause Intelligence
                        </h2>

                        <div
                            className="text-sm"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            AI Powered Analysis
                        </div>

                    </div>

                </div>

                <span
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                        background: "#22c55e",
                        color: "#fff",
                    }}
                >
                    94% Confidence
                </span>

            </div>

            {/* DOMINANT POLLUTANT */}

            <div
                className="rounded-xl p-4 mb-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-2">

                    <FaBullseye color="#ef4444" />

                    <span
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Dominant Pollutant
                    </span>

                </div>

                <div className="text-2xl font-bold text-red-500">
                    PM2.5
                </div>

            </div>

            {/* SOURCE */}

            <div
                className="rounded-xl p-4 mb-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-2">

                    <FaMapMarkerAlt color="#f59e0b" />

                    <span
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Likely Source
                    </span>

                </div>

                <div
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    Material Handling Area
                </div>

            </div>

            {/* EVIDENCE */}

            <div
                className="rounded-xl p-4 mb-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-3">

                    <FaChartLine color="#06b6d4" />

                    <span
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Evidence
                    </span>

                </div>

                <div
                    className="space-y-2 text-sm"
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    <div>• PM2.5 increased 12%</div>
                    <div>• AQI increased 8 points</div>
                    <div>• VOC stable</div>
                    <div>• Wind Direction NW</div>
                </div>

            </div>

            {/* ACTION */}

            <div
                className="rounded-xl p-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2 mb-2">

                    <FaLightbulb color="#22c55e" />

                    <span
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Recommended Action
                    </span>

                </div>

                <div
                    style={{
                        color: "var(--text-secondary)",
                    }}
                >
                    Enable dust suppression and inspect transfer points.
                </div>

            </div>

        </div>
    );
}

export default RootCausePanel;