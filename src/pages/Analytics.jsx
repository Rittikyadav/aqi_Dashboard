import {
    FaChartLine,
    FaBrain,
    FaLeaf,
    FaWind,
    FaCloud,
    FaBolt,
    FaArrowUp,
    FaArrowDown,
} from "react-icons/fa";

function Analytics() {
    return (
        <div className="space-y-6">

            {/* Header */}

            <div className="card p-6">

                <div className="flex justify-between items-center">

                    <div>

                        <h1
                            className="text-3xl font-bold"
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            Analytics Intelligence Center
                        </h1>

                        <p
                            className="mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Advanced environmental analytics, forecasting and AI-driven insights.
                        </p>

                    </div>

                    <div
                        className="px-4 py-2 rounded-xl"
                        style={{
                            background: "#22c55e20",
                            color: "#22c55e",
                        }}
                    >
                        LIVE ANALYTICS
                    </div>

                </div>

            </div>

            {/* KPI ROW */}

            <div className="grid grid-cols-4 gap-6">

                <div className="card p-5">
                    <FaLeaf
                        size={24}
                        color="#22c55e"
                    />
                    <div className="mt-4 text-4xl font-bold">
                        96%
                    </div>
                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Environmental Performance
                    </div>
                </div>

                <div className="card p-5">
                    <FaBrain
                        size={24}
                        color="#8b5cf6"
                    />
                    <div className="mt-4 text-4xl font-bold">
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
                    <FaWind
                        size={24}
                        color="#06b6d4"
                    />
                    <div className="mt-4 text-4xl font-bold">
                        128
                    </div>
                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Current AQI
                    </div>
                </div>

                <div className="card p-5">
                    <FaBolt
                        size={24}
                        color="#f59e0b"
                    />
                    <div className="mt-4 text-4xl font-bold">
                        +8
                    </div>
                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Forecast Change
                    </div>
                </div>

            </div>

            {/* ANALYTICS GRID */}

            <div className="grid grid-cols-3 gap-6">

                {/* AI ANALYTICS */}

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-4">
                        AI Analytics Engine
                    </h2>

                    <div className="space-y-4">

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background: "var(--bg-tertiary)",
                            }}
                        >
                            <div className="font-semibold">
                                Root Cause
                            </div>

                            <div
                                className="mt-2 text-sm"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                Material handling activity contributing to PM2.5 rise.
                            </div>

                        </div>

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background: "var(--bg-tertiary)",
                            }}
                        >
                            <div className="font-semibold">
                                Forecast
                            </div>

                            <div
                                className="mt-2 text-sm"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                AQI likely to increase by 8 points in 2 hours.
                            </div>

                        </div>

                    </div>

                </div>

                {/* CORRELATION MATRIX */}

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-4">
                        Pollutant Correlation
                    </h2>

                    <div className="grid grid-cols-3 gap-2">

                        {[
                            "AQI",
                            "PM2.5",
                            "VOC",
                            "CO₂",
                            "NO₂",
                            "SO₂",
                            "Temp",
                            "Humidity",
                            "Wind",
                        ].map((item) => (
                            <div
                                key={item}
                                className="
                h-16
                rounded-lg
                flex
                items-center
                justify-center
                "
                                style={{
                                    background:
                                        "rgba(6,182,212,.15)",
                                }}
                            >
                                {item}
                            </div>
                        ))}

                    </div>

                </div>

                {/* FORECAST ACCURACY */}

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-4">
                        Forecast Accuracy
                    </h2>

                    <div className="space-y-4">

                        <div>
                            <div className="flex justify-between">
                                <span>24 Hour</span>
                                <span>94%</span>
                            </div>

                            <div
                                className="h-2 rounded-full mt-2"
                                style={{
                                    background:
                                        "var(--bg-tertiary)",
                                }}
                            >
                                <div
                                    className="h-full rounded-full"
                                    style={{
                                        width: "94%",
                                        background: "#22c55e",
                                    }}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between">
                                <span>7 Day</span>
                                <span>89%</span>
                            </div>

                            <div
                                className="h-2 rounded-full mt-2"
                                style={{
                                    background:
                                        "var(--bg-tertiary)",
                                }}
                            >
                                <div
                                    className="h-full rounded-full"
                                    style={{
                                        width: "89%",
                                        background: "#06b6d4",
                                    }}
                                />
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* TOP CONTRIBUTORS */}

            <div className="card p-6">

                <h2 className="text-xl font-semibold mb-5">
                    Pollution Contributors
                </h2>

                <div className="grid grid-cols-4 gap-4">

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div className="text-red-500">
                            PM2.5
                        </div>

                        <div className="text-3xl font-bold">
                            42%
                        </div>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div className="text-yellow-500">
                            VOC
                        </div>

                        <div className="text-3xl font-bold">
                            26%
                        </div>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div className="text-cyan-500">
                            CO₂
                        </div>

                        <div className="text-3xl font-bold">
                            18%
                        </div>

                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div className="text-green-500">
                            NO₂
                        </div>

                        <div className="text-3xl font-bold">
                            14%
                        </div>

                    </div>

                </div>

            </div>

            {/* ANOMALY ENGINE */}

            <div className="card p-6">

                <h2 className="text-xl font-semibold mb-4">
                    AI Anomaly Detection
                </h2>

                <div className="space-y-3">

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        🔍 VOC rise detected outside expected pattern.
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        🔍 PM2.5 spike correlated with conveyor operation.
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        🔍 Forecast confidence remains above 94%.
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Analytics;