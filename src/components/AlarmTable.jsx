import {
    FaExclamationTriangle,
    FaCheckCircle,
    FaClock,
} from "react-icons/fa";

function AlarmTable() {
    const alarms = [
        {
            severity: "CRITICAL",
            source: "AQI-01",
            message: "PM2.5 exceeded threshold",
            time: "14:32:15",
            color: "#ef4444",
        },
        {
            severity: "WARNING",
            source: "AQI-03",
            message: "VOC increasing rapidly",
            time: "14:25:10",
            color: "#f59e0b",
        },
        {
            severity: "INFO",
            source: "AI Engine",
            message: "Forecast model updated",
            time: "14:12:02",
            color: "#06b6d4",
        },
    ];

    return (
        <div className="card p-5 h-full">

            <div className="flex justify-between items-center mb-5">

                <h2
                    className="text-xl font-semibold"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    Alarm Command Center
                </h2>

                <span
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                        background: "#ef4444",
                        color: "#fff",
                    }}
                >
                    3 Active
                </span>

            </div>

            {/* KPIs */}

            <div className="grid grid-cols-3 gap-3 mb-5">

                <div
                    className="rounded-xl p-3"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div className="text-red-500 text-xl font-bold">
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

                <div
                    className="rounded-xl p-3"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div className="text-yellow-500 text-xl font-bold">
                        1
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Warning
                    </div>
                </div>

                <div
                    className="rounded-xl p-3"
                    style={{
                        background: "var(--bg-tertiary)",
                    }}
                >
                    <div className="text-cyan-500 text-xl font-bold">
                        1
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Info
                    </div>
                </div>

            </div>

            {/* Alarm List */}

            <div className="space-y-3">

                {alarms.map((alarm, idx) => (
                    <div
                        key={idx}
                        className="rounded-xl p-4"
                        style={{
                            background: "var(--bg-tertiary)",
                            borderLeft: `4px solid ${alarm.color}`,
                        }}
                    >

                        <div className="flex justify-between">

                            <div
                                className="font-semibold"
                                style={{
                                    color: "var(--text-primary)",
                                }}
                            >
                                {alarm.message}
                            </div>

                            <div
                                style={{
                                    color: alarm.color,
                                }}
                            >
                                {alarm.severity}
                            </div>

                        </div>

                        <div
                            className="text-sm mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Source: {alarm.source}
                        </div>

                        <div
                            className="text-sm"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Time: {alarm.time}
                        </div>

                    </div>
                ))}

            </div>

            {/* Alarm Health */}

            <div
                className="rounded-xl p-4 mt-5"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex items-center gap-2">

                    <FaCheckCircle
                        color="#22c55e"
                    />

                    <span
                        style={{
                            color: "var(--text-primary)",
                        }}
                    >
                        Alarm Processing Healthy
                    </span>

                </div>

            </div>

        </div>
    );
}

export default AlarmTable;