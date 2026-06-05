import {
    FaExclamationTriangle,
    FaBell,
    FaCheckCircle,
    FaClock,
    FaShieldAlt,
    FaChartLine,
} from "react-icons/fa";

function AlarmCenter() {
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
                            Alarm Command Center
                        </h1>

                        <p
                            className="mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Real-time environmental alarm monitoring and response management.
                        </p>

                    </div>

                    <div
                        className="px-4 py-2 rounded-xl"
                        style={{
                            background: "#ef444420",
                            color: "#ef4444",
                        }}
                    >
                        3 ACTIVE ALARMS
                    </div>

                </div>

            </div>

            {/* KPI */}

            <div className="grid grid-cols-4 gap-6">

                <div className="card p-5">

                    <FaExclamationTriangle
                        size={24}
                        color="#ef4444"
                    />

                    <div className="text-4xl font-bold mt-4">
                        1
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Critical
                    </div>

                </div>

                <div className="card p-5">

                    <FaBell
                        size={24}
                        color="#f59e0b"
                    />

                    <div className="text-4xl font-bold mt-4">
                        2
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Warning
                    </div>

                </div>

                <div className="card p-5">

                    <FaCheckCircle
                        size={24}
                        color="#22c55e"
                    />

                    <div className="text-4xl font-bold mt-4">
                        128
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Resolved
                    </div>

                </div>

                <div className="card p-5">

                    <FaClock
                        size={24}
                        color="#06b6d4"
                    />

                    <div className="text-4xl font-bold mt-4">
                        4m
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Avg Response
                    </div>

                </div>

            </div>

            {/* MAIN GRID */}

            <div className="grid grid-cols-3 gap-6">

                {/* LIVE FEED */}

                <div className="col-span-2 card p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Live Alarm Feed
                    </h2>

                    <div className="space-y-4">

                        <div
                            className="rounded-xl p-4 border-l-4"
                            style={{
                                background: "var(--bg-tertiary)",
                                borderColor: "#ef4444",
                            }}
                        >
                            <div className="flex justify-between">

                                <span className="font-semibold text-red-500">
                                    CRITICAL
                                </span>

                                <span>14:32:15</span>

                            </div>

                            <div className="mt-2">
                                PM2.5 exceeded threshold
                            </div>

                            <div
                                className="text-sm mt-1"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                Source: AQI-01
                            </div>

                        </div>

                        <div
                            className="rounded-xl p-4 border-l-4"
                            style={{
                                background: "var(--bg-tertiary)",
                                borderColor: "#f59e0b",
                            }}
                        >
                            <div className="flex justify-between">

                                <span className="font-semibold text-yellow-500">
                                    WARNING
                                </span>

                                <span>14:26:02</span>

                            </div>

                            <div className="mt-2">
                                VOC trend rising rapidly
                            </div>

                            <div
                                className="text-sm mt-1"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                Source: AQI-03
                            </div>

                        </div>

                        <div
                            className="rounded-xl p-4 border-l-4"
                            style={{
                                background: "var(--bg-tertiary)",
                                borderColor: "#06b6d4",
                            }}
                        >
                            <div className="flex justify-between">

                                <span className="font-semibold text-cyan-500">
                                    INFO
                                </span>

                                <span>14:18:11</span>

                            </div>

                            <div className="mt-2">
                                AI Forecast Triggered
                            </div>

                            <div
                                className="text-sm mt-1"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                Source: AI Engine
                            </div>

                        </div>

                    </div>

                </div>

                {/* RESPONSE PANEL */}

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-5">
                        Response Center
                    </h2>

                    <div className="space-y-4">

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background: "var(--bg-tertiary)",
                            }}
                        >
                            <div className="font-semibold">
                                Suggested Action
                            </div>

                            <div
                                className="mt-2 text-sm"
                                style={{
                                    color: "var(--text-secondary)",
                                }}
                            >
                                Enable dust suppression immediately.
                            </div>

                        </div>

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background: "var(--bg-tertiary)",
                            }}
                        >
                            <div className="font-semibold">
                                AI Confidence
                            </div>

                            <div className="mt-2 text-green-500">
                                94%
                            </div>

                        </div>

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background: "var(--bg-tertiary)",
                            }}
                        >
                            <div className="font-semibold">
                                Impact Zone
                            </div>

                            <div className="mt-2">
                                Material Handling Area
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* ALARM HEALTH */}

            <div className="grid grid-cols-2 gap-6">

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-4">
                        Alarm Statistics
                    </h2>

                    <div className="space-y-3">

                        <div className="flex justify-between">
                            <span>Today</span>
                            <span>14</span>
                        </div>

                        <div className="flex justify-between">
                            <span>This Week</span>
                            <span>67</span>
                        </div>

                        <div className="flex justify-between">
                            <span>This Month</span>
                            <span>248</span>
                        </div>

                    </div>

                </div>

                <div className="card p-5">

                    <h2 className="text-xl font-semibold mb-4">
                        System Health
                    </h2>

                    <div className="flex items-center gap-3">

                        <FaShieldAlt
                            color="#22c55e"
                        />

                        <span>
                            Alarm Engine Healthy
                        </span>

                    </div>

                    <div
                        className="mt-4 h-3 rounded-full"
                        style={{
                            background: "var(--bg-tertiary)",
                        }}
                    >
                        <div
                            className="h-full rounded-full"
                            style={{
                                width: "98%",
                                background: "#22c55e",
                            }}
                        />
                    </div>

                </div>

            </div>

        </div>
    );
}

export default AlarmCenter;