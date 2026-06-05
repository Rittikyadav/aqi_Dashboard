import {
    FaChild,
    FaUser,
    FaUserShield,
    FaLungs,
    FaHeartbeat,
    FaBrain,
    FaExclamationTriangle,
    FaCheckCircle,
} from "react-icons/fa";

function HealthRisk() {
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
                            Health Risk Intelligence
                        </h1>

                        <p
                            className="mt-2"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            Population health impact analysis based on environmental conditions.
                        </p>

                    </div>

                    <div
                        className="px-4 py-2 rounded-xl"
                        style={{
                            background: "#22c55e20",
                            color: "#22c55e",
                        }}
                    >
                        HEALTH MONITOR ACTIVE
                    </div>

                </div>

            </div>

            {/* RISK CARDS */}

            <div className="grid grid-cols-4 gap-6">

                <div className="card p-5">

                    <FaChild
                        size={24}
                        color="#06b6d4"
                    />

                    <div className="text-4xl font-bold mt-4">
                        Moderate
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Children Risk
                    </div>

                </div>

                <div className="card p-5">

                    <FaUser
                        size={24}
                        color="#22c55e"
                    />

                    <div className="text-4xl font-bold mt-4">
                        Low
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Adult Risk
                    </div>

                </div>

                <div className="card p-5">

                    <FaUserShield
                        size={24}
                        color="#f59e0b"
                    />

                    <div className="text-4xl font-bold mt-4">
                        Moderate
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Elderly Risk
                    </div>

                </div>

                <div className="card p-5">

                    <FaLungs
                        size={24}
                        color="#ef4444"
                    />

                    <div className="text-4xl font-bold mt-4">
                        High
                    </div>

                    <div
                        style={{
                            color: "var(--text-secondary)",
                        }}
                    >
                        Asthma Risk
                    </div>

                </div>

            </div>

            {/* MAIN GRID */}

            <div className="grid grid-cols-3 gap-6">

                {/* HEALTH INDEX */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaHeartbeat color="#ef4444" />

                        <h2 className="text-xl font-semibold">
                            Health Impact Index
                        </h2>

                    </div>

                    <div className="flex justify-center">

                        <div className="relative w-52 h-52">

                            <svg
                                viewBox="0 0 120 120"
                                className="w-full h-full rotate-[-90deg]"
                            >

                                <circle
                                    cx="60"
                                    cy="60"
                                    r="50"
                                    stroke="rgba(255,255,255,.08)"
                                    strokeWidth="10"
                                    fill="none"
                                />

                                <circle
                                    cx="60"
                                    cy="60"
                                    r="50"
                                    stroke="#22c55e"
                                    strokeWidth="10"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray="314"
                                    strokeDashoffset="56"
                                />

                            </svg>

                            <div
                                className="
                absolute
                inset-0
                flex
                flex-col
                items-center
                justify-center
                "
                            >

                                <div className="text-5xl font-bold">
                                    82
                                </div>

                                <div
                                    style={{
                                        color:
                                            "var(--text-secondary)",
                                    }}
                                >
                                    HEALTH SCORE
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* AI ANALYSIS */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaBrain color="#8b5cf6" />

                        <h2 className="text-xl font-semibold">
                            AI Health Analysis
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
                            Increased PM2.5 levels may impact individuals with respiratory conditions.
                        </div>

                        <div
                            className="rounded-xl p-4"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            Children and elderly populations show highest exposure sensitivity.
                        </div>

                    </div>

                </div>

                {/* ALERTS */}

                <div className="card p-5">

                    <div className="flex items-center gap-2 mb-5">

                        <FaExclamationTriangle
                            color="#f59e0b"
                        />

                        <h2 className="text-xl font-semibold">
                            Health Alerts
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
                            Asthma exposure elevated
                        </div>

                        <div
                            className="rounded-xl p-3"
                            style={{
                                background:
                                    "var(--bg-tertiary)",
                            }}
                        >
                            Sensitive groups advised caution
                        </div>

                    </div>

                </div>

            </div>

            {/* POPULATION IMPACT */}

            <div className="card p-6">

                <h2 className="text-xl font-semibold mb-5">
                    Population Impact Assessment
                </h2>

                <div className="grid grid-cols-4 gap-4">

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div>Children</div>
                        <div className="text-3xl font-bold mt-2">
                            68%
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div>Adults</div>
                        <div className="text-3xl font-bold mt-2">
                            24%
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div>Elderly</div>
                        <div className="text-3xl font-bold mt-2">
                            56%
                        </div>
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        <div>Asthma</div>
                        <div className="text-3xl font-bold mt-2">
                            81%
                        </div>
                    </div>

                </div>

            </div>

            {/* RECOMMENDATIONS */}

            <div className="card p-6">

                <div className="flex items-center gap-2 mb-5">

                    <FaCheckCircle color="#22c55e" />

                    <h2 className="text-xl font-semibold">
                        Recommended Actions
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
                        Reduce outdoor exposure for sensitive groups.
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Increase dust suppression near pollution hotspots.
                    </div>

                    <div
                        className="rounded-xl p-4"
                        style={{
                            background:
                                "var(--bg-tertiary)",
                        }}
                    >
                        Monitor AQI continuously over the next 4 hours.
                    </div>

                </div>

            </div>

        </div>
    );
}

export default HealthRisk;