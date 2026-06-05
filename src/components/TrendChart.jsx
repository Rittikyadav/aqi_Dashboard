import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

import { useTheme } from "../context/ThemeContext";

const trendData = [
    {
        time: "10:00",
        AQI: 102,
        PM25: 36,
        VOC: 115,
        CO2: 520,
    },
    {
        time: "11:00",
        AQI: 118,
        PM25: 44,
        VOC: 128,
        CO2: 560,
    },
    {
        time: "12:00",
        AQI: 109,
        PM25: 39,
        VOC: 122,
        CO2: 545,
    },
    {
        time: "13:00",
        AQI: 135,
        PM25: 57,
        VOC: 148,
        CO2: 610,
    },
    {
        time: "14:00",
        AQI: 126,
        PM25: 51,
        VOC: 142,
        CO2: 590,
    },
    {
        time: "15:00",
        AQI: 148,
        PM25: 64,
        VOC: 170,
        CO2: 660,
    },
];

function TrendChart() {
    const { darkMode } = useTheme();

    return (
        <div>

            {/* KPI ROW */}

            <div className="grid grid-cols-4 gap-4 mb-6">

                <div
                    className="rounded-xl p-4"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div
                        className="text-sm"
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        AQI
                    </div>

                    <div
                        className="text-2xl font-bold mt-1"
                        style={{
                            color: "#06b6d4",
                        }}
                    >
                        128
                    </div>
                </div>

                <div
                    className="rounded-xl p-4"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div
                        className="text-sm"
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        PM2.5
                    </div>

                    <div
                        className="text-2xl font-bold mt-1"
                        style={{
                            color: "#ef4444",
                        }}
                    >
                        58
                    </div>
                </div>

                <div
                    className="rounded-xl p-4"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div
                        className="text-sm"
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        VOC
                    </div>

                    <div
                        className="text-2xl font-bold mt-1"
                        style={{
                            color: "#8b5cf6",
                        }}
                    >
                        170
                    </div>
                </div>

                <div
                    className="rounded-xl p-4"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div
                        className="text-sm"
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        CO₂
                    </div>

                    <div
                        className="text-2xl font-bold mt-1"
                        style={{
                            color: "#22c55e",
                        }}
                    >
                        650
                    </div>
                </div>

            </div>

            <div className="grid grid-cols-4 gap-6">

                {/* CHART */}

                <div className="col-span-3 h-[420px]">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <LineChart data={trendData}>

                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke={
                                    darkMode
                                        ? "#334155"
                                        : "#d1d5db"
                                }
                            />

                            <XAxis
                                dataKey="time"
                                stroke={
                                    darkMode
                                        ? "#94a3b8"
                                        : "#64748b"
                                }
                            />

                            <YAxis
                                stroke={
                                    darkMode
                                        ? "#94a3b8"
                                        : "#64748b"
                                }
                            />

                            <Tooltip
                                contentStyle={{
                                    background: darkMode
                                        ? "#1e293b"
                                        : "#ffffff",
                                    borderRadius: "12px",
                                    border: "none",
                                }}
                            />

                            <Legend />

                            <Line
                                type="natural"
                                dataKey="AQI"
                                stroke="#06b6d4"
                                strokeWidth={4}
                                dot={false}
                                activeDot={{
                                    r: 8,
                                }}
                            />

                            <Line
                                type="natural"
                                dataKey="PM25"
                                stroke="#ef4444"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{
                                    r: 8,
                                }}
                            />

                            <Line
                                type="natural"
                                dataKey="VOC"
                                stroke="#8b5cf6"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{
                                    r: 8,
                                }}
                            />

                            <Line
                                type="natural"
                                dataKey="CO2"
                                stroke="#22c55e"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{
                                    r: 8,
                                }}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

                {/* AI ANALYTICS */}

                <div
                    className="rounded-xl p-4"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >

                    <h3
                        className="font-semibold mb-4"
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Live Analytics
                    </h3>

                    <div className="space-y-4">

                        <div>
                            <div
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                AQI Trend
                            </div>

                            <div className="text-yellow-500">
                                ↑ Rising
                            </div>
                        </div>

                        <div>
                            <div
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                PM2.5
                            </div>

                            <div className="text-red-500">
                                ↑ 12%
                            </div>
                        </div>

                        <div>
                            <div
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                VOC
                            </div>

                            <div className="text-purple-500">
                                Stable
                            </div>
                        </div>

                        <div>
                            <div
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                Forecast
                            </div>

                            <div
                                style={{
                                    color: "var(--accent)",
                                }}
                            >
                                +8 AQI
                            </div>
                        </div>

                        <div>
                            <div
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                Confidence
                            </div>

                            <div className="text-green-500">
                                94%
                            </div>
                        </div>

                    </div>

                    <div
                        className="rounded-xl p-3 mt-6"
                        style={{
                            background: "var(--bg-primary)",
                        }}
                    >
                        <div
                            className="text-sm"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            AI Insight
                        </div>

                        <div
                            className="mt-2 text-sm"
                            style={{
                                color: "var(--text-primary)",
                            }}
                        >
                            PM2.5 remains the dominant contributor to AQI fluctuations. Elevated readings suggest increased dust activity.
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default TrendChart;