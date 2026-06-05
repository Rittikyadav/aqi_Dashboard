import {
    FaLeaf,
    FaShieldAlt,
    FaHeartbeat,
    FaRobot,
} from "react-icons/fa";

function EnvironmentalScore() {
    const score = 92;

    return (
        <div className="card p-5 h-full">

            {/* Header */}

            <div className="flex justify-between items-center mb-5">

                <h2
                    className="text-xl font-semibold"
                    style={{
                        color: "var(--text-primary)",
                    }}
                >
                    Environmental Index
                </h2>

                <FaLeaf
                    size={22}
                    color="#22c55e"
                />

            </div>

            {/* Circular Ring */}

            <div className="flex justify-center">

                <div className="relative w-48 h-48">

                    <svg
                        className="w-full h-full rotate-[-90deg]"
                        viewBox="0 0 120 120"
                    >

                        <circle
                            cx="60"
                            cy="60"
                            r="50"
                            stroke="rgba(255,255,255,0.08)"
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
                            strokeDashoffset="25"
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

                        <div
                            className="text-5xl font-bold"
                            style={{
                                color: "#22c55e",
                            }}
                        >
                            {score}
                        </div>

                        <div
                            className="text-sm"
                            style={{
                                color: "var(--text-secondary)",
                            }}
                        >
                            EXCELLENT
                        </div>

                    </div>

                </div>

            </div>

            {/* Metrics */}

            <div className="space-y-4 mt-5">

                <div>

                    <div className="flex justify-between">

                        <div className="flex items-center gap-2">

                            <FaLeaf color="#22c55e" />

                            <span
                                style={{
                                    color:
                                        "var(--text-primary)",
                                }}
                            >
                                Air Quality
                            </span>

                        </div>

                        <span
                            style={{
                                color: "#22c55e",
                            }}
                        >
                            94%
                        </span>

                    </div>

                </div>

                <div>

                    <div className="flex justify-between">

                        <div className="flex items-center gap-2">

                            <FaShieldAlt color="#06b6d4" />

                            <span
                                style={{
                                    color:
                                        "var(--text-primary)",
                                }}
                            >
                                Compliance
                            </span>

                        </div>

                        <span
                            style={{
                                color: "#06b6d4",
                            }}
                        >
                            96%
                        </span>

                    </div>

                </div>

                <div>

                    <div className="flex justify-between">

                        <div className="flex items-center gap-2">

                            <FaHeartbeat color="#f59e0b" />

                            <span
                                style={{
                                    color:
                                        "var(--text-primary)",
                                }}
                            >
                                Health Index
                            </span>

                        </div>

                        <span
                            style={{
                                color: "#f59e0b",
                            }}
                        >
                            82%
                        </span>

                    </div>

                </div>

            </div>

            {/* AI Confidence */}

            <div
                className="rounded-xl p-4 mt-5"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div className="flex justify-between">

                    <div className="flex items-center gap-2">

                        <FaRobot
                            color="#8b5cf6"
                        />

                        <span
                            style={{
                                color:
                                    "var(--text-primary)",
                            }}
                        >
                            AI Confidence
                        </span>

                    </div>

                    <span
                        style={{
                            color: "#8b5cf6",
                        }}
                    >
                        94%
                    </span>

                </div>

            </div>

            {/* Status */}

            <div
                className="rounded-xl p-4 mt-4"
                style={{
                    background: "var(--bg-tertiary)",
                }}
            >

                <div
                    className="text-sm"
                    style={{
                        color:
                            "var(--text-secondary)",
                    }}
                >
                    Site Status
                </div>

                <div
                    className="mt-2 font-semibold"
                    style={{
                        color: "#22c55e",
                    }}
                >
                    Excellent Environmental Conditions
                </div>

            </div>

        </div>
    );
}

export default EnvironmentalScore;